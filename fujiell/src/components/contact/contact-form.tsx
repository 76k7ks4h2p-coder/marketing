'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useActionState, useEffect, useId, useRef, useSyncExternalStore } from 'react'

import { type ContactField, type ContactState, submitContact } from '@/app/contact/actions'
import mascotFront from '@/assets/mascot/front.png'
import { ArrowIcon, CheckIcon } from '@/components/ui/icons'
import { COMPANY } from '@/content/site'

const TYPES = [
  { value: 'business', label: '商品・お取引について' },
  { value: 'recruit', label: '採用について' },
  { value: 'other', label: 'その他' },
] as const

const initialState: ContactState = { status: 'idle' }

/* URL の ?type=recruit などで種別を選んだ状態にする（静的に書き出したページのまま読めるよう、表示後に読む） */
const noSubscribe = () => () => {}
const readTypeFromUrl = () => new URLSearchParams(window.location.search).get('type')

const inputClass =
  'w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3.5 text-base transition outline-none placeholder:text-ink-3 focus:border-blue focus:ring-4 focus:ring-blue/15 aria-[invalid=true]:border-pink-deep aria-[invalid=true]:bg-pink-soft/40'

function Field({
  name,
  label,
  required,
  hint,
  error,
  children,
}: {
  name: ContactField
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: (props: {
    id: string
    name: ContactField
    'aria-invalid': boolean
    'aria-describedby'?: string
    'aria-required'?: boolean
  }) => React.ReactNode
}) {
  const id = useId()
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(' ')
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2 font-bold">
        {label}
        {required ? (
          <span className="rounded-full bg-pink-deep px-2 py-0.5 text-[0.68rem] tracking-[0.08em] text-white">
            必須
          </span>
        ) : (
          <span className="rounded-full bg-cream-2 px-2 py-0.5 text-[0.68rem] tracking-[0.08em] text-ink-2">
            任意
          </span>
        )}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-ink-2">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">
        {children({
          id,
          name,
          'aria-invalid': Boolean(error),
          'aria-describedby': describedBy || undefined,
          'aria-required': required || undefined,
        })}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm font-bold text-pink-deep">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function ContactForm() {
  const urlType = useSyncExternalStore(noSubscribe, readTypeFromUrl, () => null)
  const presetType = TYPES.some((t) => t.value === urlType) ? urlType : 'business'
  const [state, formAction, pending] = useActionState(submitContact, initialState)
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const errors = state.fieldErrors ?? {}
  const v = state.values ?? {}

  // 送信後：エラーなら最初のエラー項目へ、完了ならメッセージへフォーカスを移す
  useEffect(() => {
    if (state.status === 'error') {
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ;(first ?? formRef.current?.querySelector<HTMLElement>('[role="alert"]'))?.focus()
    } else if (state.status === 'success') {
      doneRef.current?.focus()
      doneRef.current?.scrollIntoView({ block: 'center' })
    }
  }, [state])

  if (state.status === 'success') {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-center rounded-[2rem] bg-paper px-6 py-14 text-center ring-1 ring-line outline-none md:px-12"
      >
        <Image src={mascotFront} alt="" sizes="160px" className="h-auto w-32 md:w-40" />
        <p className="mt-6 flex items-center gap-2 font-maru text-2xl font-bold">
          <span className="grid size-8 place-items-center rounded-full bg-blue text-white">
            <CheckIcon className="size-4" />
          </span>
          送信が完了しました
        </p>
        <p className="mt-4 max-w-md text-ink-2">
          お問い合わせありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。
          お急ぎの場合は、お電話（{COMPANY.tel}）でもお受けしています。
        </p>
        {state.preview ? (
          <p className="mt-4 rounded-xl bg-cream-2 px-4 py-2 text-xs text-ink-2">
            ※ 開発環境のため、メールは送信せずサーバーのログに出力しました。
          </p>
        ) : null}
        <Link
          href="/"
          className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-cream"
        >
          トップページへ
          <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      aria-busy={pending}
      className="rounded-[2rem] bg-paper p-6 ring-1 ring-line sm:p-8 md:p-12"
    >
      {state.status === 'error' && state.message ? (
        <div
          role="alert"
          tabIndex={-1}
          className="mb-8 rounded-2xl bg-pink-soft px-5 py-4 font-bold text-pink-deep outline-none"
        >
          {state.message}
        </div>
      ) : null}

      <fieldset>
        <legend className="flex items-center gap-2 font-bold">
          お問い合わせの種別
          <span className="rounded-full bg-pink-deep px-2 py-0.5 text-[0.68rem] tracking-[0.08em] text-white">
            必須
          </span>
        </legend>
        {/* URL の ?type= はハイドレーション後に読めるため、値が変わったら作り直して初期選択に反映する
            （一度描画したラジオは defaultChecked を変えても選択が切り替わらない） */}
        <div key={v.type || presetType} className="mt-3 flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <label key={t.value} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={t.value}
                defaultChecked={(v.type || presetType) === t.value}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-bold transition peer-checked:border-blue peer-checked:bg-blue peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-blue/30 hover:border-ink/40">
                {t.label}
              </span>
            </label>
          ))}
        </div>
        {errors.type ? (
          <p className="mt-2 text-sm font-bold text-pink-deep">{errors.type}</p>
        ) : null}
      </fieldset>

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        <Field name="name" label="お名前" required error={errors.name}>
          {(p) => (
            <input
              {...p}
              type="text"
              autoComplete="name"
              placeholder="例：山田 花子"
              defaultValue={v.name}
              className={inputClass}
            />
          )}
        </Field>
        <Field name="kana" label="フリガナ" required error={errors.kana}>
          {(p) => (
            <input
              {...p}
              type="text"
              placeholder="例：ヤマダ ハナコ"
              defaultValue={v.kana}
              className={inputClass}
            />
          )}
        </Field>
        <div className="md:col-span-2">
          <Field name="company" label="会社名・店舗名" error={errors.company}>
            {(p) => (
              <input
                {...p}
                type="text"
                autoComplete="organization"
                placeholder="例：株式会社〇〇"
                defaultValue={v.company}
                className={inputClass}
              />
            )}
          </Field>
        </div>
        <Field name="tel" label="電話番号" required error={errors.tel}>
          {(p) => (
            <input
              {...p}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="例：084-967-0003"
              defaultValue={v.tel}
              className={inputClass}
            />
          )}
        </Field>
        <Field name="email" label="メールアドレス" required error={errors.email}>
          {(p) => (
            <input
              {...p}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="例：info@example.com"
              defaultValue={v.email}
              className={inputClass}
            />
          )}
        </Field>
        <div className="md:col-span-2">
          <Field
            name="message"
            label="お問い合わせ内容"
            required
            hint="商品名・数量・ご希望の時期など、わかる範囲でご記入ください。"
            error={errors.message}
          >
            {(p) => (
              <textarea
                {...p}
                rows={7}
                defaultValue={v.message}
                className={`${inputClass} min-h-40 resize-y leading-relaxed`}
              />
            )}
          </Field>
        </div>
      </div>

      {/* ボット対策（人には見えない欄） */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          ウェブサイト
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="mt-9 border-t border-line pt-8">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="agree"
            defaultChecked={v.agree === 'on'}
            aria-invalid={Boolean(errors.agree)}
            aria-describedby={errors.agree ? 'agree-error' : undefined}
            className="mt-1 size-5 shrink-0 accent-blue"
          />
          <span>
            <Link href="/privacy/" className="font-bold text-blue underline underline-offset-4">
              プライバシーポリシー
            </Link>
            に同意のうえ送信します。
          </span>
        </label>
        {errors.agree ? (
          <p id="agree-error" className="mt-2 text-sm font-bold text-pink-deep">
            {errors.agree}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="group mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-blue px-8 font-bold tracking-[0.1em] text-white shadow-[0_12px_30px_-14px_rgb(0_94_194/0.9)] transition hover:bg-blue-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {pending ? '送信しています…' : '送信する'}
          {pending ? null : (
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
          )}
        </button>
      </div>
    </form>
  )
}
