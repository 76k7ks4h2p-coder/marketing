'use server'

import { z } from 'zod'

import { COMPANY } from '@/content/site'

/*
 * お問い合わせフォームの送信処理（Server Action）
 * - 入力は必ずサーバー側で検証する
 * - RESEND_API_KEY / CONTACT_FROM_EMAIL / CONTACT_TO_EMAIL が設定されていればメールで送信する
 * - 未設定の場合：開発中は内容をサーバーのログに出して成功扱い、本番では電話での問い合わせを案内する
 */

export type ContactField =
  'type' | 'name' | 'kana' | 'company' | 'tel' | 'email' | 'message' | 'agree'

export type ContactState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  fieldErrors?: Partial<Record<ContactField, string>>
  /** 入力エラー時に、入力済みの内容を戻すための値 */
  values?: Partial<Record<ContactField, string>>
  /** 開発環境でメールを送らずに受け付けた場合 */
  preview?: boolean
}

const TYPES = {
  business: '商品・お取引について',
  recruit: '採用について',
  other: 'その他',
} as const

/** ひらがなをカタカナに（フリガナ欄でひらがな入力されても受け付ける） */
const toKatakana = (s: string) =>
  s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))

const schema = z.object({
  type: z.enum(['business', 'recruit', 'other'], { error: 'お問い合わせの種別を選んでください' }),
  name: z
    .string()
    .trim()
    .min(1, { error: 'お名前を入力してください' })
    .max(50, { error: 'お名前は50文字以内で入力してください' }),
  kana: z
    .string()
    .trim()
    .min(1, { error: 'フリガナを入力してください' })
    .max(60, { error: 'フリガナは60文字以内で入力してください' })
    .transform(toKatakana)
    .refine((v) => /^[゠-ヿ\s　・]+$/.test(v), {
      error: 'フリガナはカタカナで入力してください',
    }),
  company: z.string().trim().max(100, { error: '100文字以内で入力してください' }),
  tel: z
    .string()
    .trim()
    .min(1, { error: '電話番号を入力してください' })
    .refine((v) => /^[0-9０-９+\-－ー()（）\s]{10,20}$/.test(v), {
      error: '電話番号の形式をご確認ください（例：084-967-0003）',
    }),
  email: z
    .string()
    .trim()
    .min(1, { error: 'メールアドレスを入力してください' })
    .pipe(z.email({ error: 'メールアドレスの形式をご確認ください' })),
  message: z
    .string()
    .trim()
    .min(1, { error: 'お問い合わせ内容を入力してください' })
    .max(3000, { error: 'お問い合わせ内容は3000文字以内で入力してください' }),
  agree: z.literal('on', { error: 'プライバシーポリシーへの同意が必要です' }),
})

const FIELDS: ContactField[] = [
  'type',
  'name',
  'kana',
  'company',
  'tel',
  'email',
  'message',
  'agree',
]

const phoneGuide = `お手数ですが、お電話（${COMPANY.tel}／受付 ${COMPANY.businessHours}）でお問い合わせください。`

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = Object.fromEntries(
    FIELDS.map((f) => [f, typeof formData.get(f) === 'string' ? (formData.get(f) as string) : '']),
  ) as Record<ContactField, string>

  // ボット対策：人には見えない欄に入力があれば、何もせず受け付けたことにする
  const honeypot = formData.get('website')
  if (typeof honeypot === 'string' && honeypot !== '') return { status: 'success' }

  const parsed = schema.safeParse(raw)
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return {
      status: 'error',
      message: '入力内容をご確認ください。',
      fieldErrors,
      values: raw,
    }
  }

  const data = parsed.data
  const subject = `【お問い合わせ】${TYPES[data.type]}（${data.name} 様）`.replace(/[\r\n]+/g, ' ')
  const text = [
    'ホームページのお問い合わせフォームから送信がありました。',
    '',
    `■ 種別：${TYPES[data.type]}`,
    `■ お名前：${data.name}（${data.kana}）`,
    `■ 会社名・店舗名：${data.company || '（未入力）'}`,
    `■ 電話番号：${data.tel}`,
    `■ メールアドレス：${data.email}`,
    '■ お問い合わせ内容：',
    data.message,
  ].join('\n')

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL

  if (!apiKey || !from || !to) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[contact] メール送信の設定がないため、内容をログに出力します。\n' + text)
      return { status: 'success', preview: true }
    }
    console.error('[contact] RESEND_API_KEY / CONTACT_FROM_EMAIL / CONTACT_TO_EMAIL が未設定です')
    return {
      status: 'error',
      message: `ただいまフォームからの送信を受け付けられません。${phoneGuide}`,
      values: raw,
    }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((s) => s.trim()),
        reply_to: data.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) throw new Error(`Resend responded ${res.status}`)
  } catch (error) {
    console.error('[contact] 送信に失敗しました', error)
    return {
      status: 'error',
      message: `送信に失敗しました。時間をおいて再度お試しいただくか、${phoneGuide}`,
      values: raw,
    }
  }

  return { status: 'success' }
}
