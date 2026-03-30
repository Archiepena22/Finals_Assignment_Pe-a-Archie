import { useState } from 'react'
import { useForm } from 'react-hook-form'

type ContactFormValues = {
  sender: string
  message: string
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>()

  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null,
  )
  const [isModalOpen, setIsModalOpen] = useState(false)

  const onSubmit = (data: ContactFormValues) => {
    setSubmittedData(data)
    setIsModalOpen(true)
  }

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-field">
          <label htmlFor="sender">Sender Name</label>
          <input
            id="sender"
            type="text"
            placeholder="Juan Dela Cruz"
            {...register('sender', { required: 'Sender name is required' })}
          />
          {errors.sender ? (
            <span className="form-error">{errors.sender.message}</span>
          ) : null}
        </div>
        <div className="form-field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            placeholder="Write your message here..."
            rows={4}
            {...register('message', { required: 'Message is required' })}
          />
          {errors.message ? (
            <span className="form-error">{errors.message.message}</span>
          ) : null}
        </div>
        <button className="primary-btn" type="submit">
          Send Message
        </button>
      </form>
      {isModalOpen && submittedData ? (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <p className="eyebrow">Message Submitted</p>
            <h3>Thanks, {submittedData.sender}!</h3>
            <p className="modal-label">Your message</p>
            <div className="modal-message">{submittedData.message}</div>
            <button
              className="primary-btn"
              type="button"
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
