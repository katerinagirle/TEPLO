import React, { useEffect, useRef, useState } from 'react'

const steps = ['Дизайн', 'Номинал', 'Для кого', 'Комментарий', 'Оплата']
const amounts = [1, 2, 3, 4, 5, 6, 7, 8, 10].map((n) => n + ' 000 ₽')

function Preview({ designs, selected, amount }) {
  const card = useRef(null)
  function tilt(event) {
    if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    card.current.style.transform = `rotateX(${-16 * y}deg) rotateY(${20 * x}deg)`
  }
  function release() {
    card.current.style.transform = ''
  }
  return (
    <div
      className="preview"
      onPointerMove={tilt}
      onPointerLeave={release}
      onPointerCancel={release}
    >
      <div className="tilt" ref={card}>
        <div className="under" />
        <div className="face">
          {designs.map(({ title, src }, i) => (
            <img key={title} src={src} alt={title} hidden={i !== selected} />
          ))}
          <output>{amount}</output>
        </div>
      </div>
    </div>
  )
}

function Choices({ values, selected, onSelect, className }) {
  return (
    <div className={className}>
      {values.map((text, i) => (
        <button key={text} aria-pressed={i === selected} onClick={() => onSelect(i)}>
          {text}
        </button>
      ))}
    </div>
  )
}

export default function CertificateBuilder({ designs, initialDesign, giftsUrl, homeUrl }) {
  const [step, setStep] = useState(0)
  const [design, setDesign] = useState(designs[initialDesign] ? initialDesign : 0)
  const [value, setValue] = useState(0)
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [wish, setWish] = useState('')
  const [error, setError] = useState('')
  const main = useRef(null)
  const phoneField = useRef(null)
  const dialog = useRef(null)

  // The standalone site keeps its screens mounted when switching routes.
  useEffect(() => {
    function choose(event) {
      setDesign(designs[event.detail] ? event.detail : 0)
      setStep(0)
      setError('')
    }
    window.addEventListener('chooseArt', choose)
    return () => window.removeEventListener('chooseArt', choose)
  }, [designs])

  function go(next) {
    const digits = phone.replace(/\D/g, '')
    const valid = /^\+?[\d\s()\-]+$/.test(phone.trim()) && /^(?:7|8)?\d{10}$/.test(digits)
    if (next > 2 && !valid) {
      setError(phone.trim() ? 'Проверьте номер телефона' : 'Укажите номер телефона')
      setStep(2)
      requestAnimationFrame(() => phoneField.current?.focus())
      return
    }
    setError('')
    if (next === steps.length) {
      dialog.current.showModal()
      return
    }
    setStep(next)
    if (main.current.getBoundingClientRect().top < 0)
      window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function reset() {
    setStep(0)
    setValue(0)
    setDesign(0)
    setPhone('')
    setName('')
    setWish('')
    setError('')
  }

  return (
    <>
      <main ref={main} className={'orderGift' + (step >= 2 ? ' lift' : '')} data-step={step}>
        <div className="trail">
          <a href={giftsUrl}>Сертификаты</a>　/　Электронный
        </div>
        <div className="progress" role="group" aria-label="Шаги заказа">
          {steps.map((text, i) => (
            <button
              key={text}
              aria-current={step === i ? 'step' : 'false'}
              onClick={() => go(i)}
            >
              <span>{i < step ? '✓' : '0' + (i + 1)}</span> {text}
            </button>
          ))}
        </div>
        <Preview designs={designs} selected={design} amount={step ? amounts[value] : ''} />
        <div className="panels" aria-live="polite">
          <section hidden={step !== 0}>
            <h1>
              Выберите дизайн
              <br />
              сертификата
            </h1>
            <Choices
              className="designs"
              values={designs.map((d) => d.title)}
              selected={design}
              onSelect={setDesign}
            />
          </section>
          <section hidden={step !== 1}>
            <h1>
              Выберите
              <br />
              номинал подарка
            </h1>
            <p>Выберите сумму, которую хотите подарить</p>
            <Choices className="values" values={amounts} selected={value} onSelect={setValue} />
          </section>
          <section hidden={step !== 2}>
            <h1>
              Кому отправим
              <br />
              немного тепла?
            </h1>
            <p>Укажите номер телефона получателя — сертификат придёт ему в сообщения.</p>
            <label>
              Номер телефона
              <input
                id="phone"
                type="tel"
                ref={phoneField}
                value={phone}
                autoComplete="off"
                placeholder="+7 (___) ___-__-__"
                maxLength={24}
                aria-invalid={!!error}
                aria-describedby="invalid"
                onChange={(e) => {
                  setPhone(e.target.value)
                  setError('')
                }}
              />
            </label>
            <small id="invalid" role="alert">
              {error}
            </small>
          </section>
          <section hidden={step !== 3}>
            <h1>
              Добавьте личное
              <br />
              послание
            </h1>
            <p>Несколько слов, которые сделают подарок ещё теплее</p>
            <label>
              Имя получателя
              <input
                id="who"
                maxLength={55}
                placeholder="Например, Маша"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              Поздравление
              <textarea
                id="wish"
                maxLength={350}
                placeholder="Желаю тепла и любви…"
                value={wish}
                onChange={(e) => setWish(e.target.value)}
              />
            </label>
          </section>
          <section hidden={step !== 4}>
            <h1>
              Всё готово
              <br />к отправке
            </h1>
            <p>Проверьте детали вашего подарка</p>
            <dl>
              <div>
                <dt>Дизайн</dt>
                <dd>{designs[design].title}</dd>
              </div>
              <div>
                <dt>Получатель</dt>
                <dd>{[name.trim(), phone.trim()].filter(Boolean).join(' · ')}</dd>
              </div>
              <div hidden={!wish.trim()}>
                <dt>Поздравление</dt>
                <dd>{wish.trim()}</dd>
              </div>
              <div>
                <dt>Итого</dt>
                <dd>{amounts[value]}</dd>
              </div>
            </dl>
          </section>
        </div>
        <div className="actions">
          <button id="back" hidden={!step} onClick={() => go(step - 1)}>
            Назад
          </button>
          <button id="forward" onClick={() => go(step + 1)}>
            {step === 4 ? 'Оплатить' : 'Далее'}
          </button>
        </div>
      </main>
      <dialog
        ref={dialog}
        onClose={reset}
        aria-labelledby="modalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close()
        }}
      >
        <button className="close" aria-label="Закрыть" onClick={() => dialog.current.close()} />
        <h2 id="modalTitle">
          Спасибо, что <span>выбрали «Тепло»!</span>
        </h2>
        <div id="content">
          <div className="thanks">
            <button
              className="pill"
              onClick={() => {
                dialog.current.close()
                location.assign(homeUrl)
              }}
            >
              Вернуться на главную
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
