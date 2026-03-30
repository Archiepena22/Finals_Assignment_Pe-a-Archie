import { useForm } from 'react-hook-form'

type ContactFormValues = {
  name: string
  email: string
  message: string
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>()

  const onSubmit = (data: ContactFormValues) => {
    alert(`Thanks ${data.name}! Your message is ready to send.`)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-field">
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          placeholder="Juan Dela Cruz"
          {...register('name', { required: 'Name is required' })}
        />
        {errors.name ? (
          <span className="form-error">{errors.name.message}</span>
        ) : null}
      </div>
      <div className="form-field">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="you@email.com"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: 'Enter a valid email',
            },
          })}
        />
        {errors.email ? (
          <span className="form-error">{errors.email.message}</span>
        ) : null}
      </div>
      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="Tell me about your project..."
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
  )
}
