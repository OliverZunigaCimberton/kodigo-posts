import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import Avatar from './Avatar'
import Icon from './Icon'

const TITLE_MAX = 100
const BODY_MAX = 500

// Mide el largo sin espacios en los extremos para que "     " no cuente como texto válido
function textRules(label, min, max) {
  return {
    required: `${label} es obligatorio`,
    validate: {
      notBlank: (value) => value.trim() !== '' || `${label} no puede contener solo espacios`,
      minLength: (value) =>
        value.trim().length >= min || `${label} debe tener al menos ${min} caracteres`,
    },
    maxLength: { value: max, message: `${label} no puede superar ${max} caracteres` },
  }
}

function FieldError({ error }) {
  if (!error) return null
  return (
    <p className="form__error" role="alert">
      <Icon name="alert" size={14} />
      {error.message}
    </p>
  )
}

export default function PostForm({
  users,
  defaultValues,
  lockUser = false,
  isEdit = false,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [submitError, setSubmitError] = useState(null)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    defaultValues: { userId: '', title: '', body: '', ...defaultValues },
    mode: 'onTouched',
  })

  const [title, body] = useWatch({ control, name: ['title', 'body'] })
  const lockedUser = lockUser && users.find((user) => user.id === Number(defaultValues.userId))

  const submit = async (data) => {
    setSubmitError(null)
    try {
      await onSubmit({
        userId: Number(data.userId),
        title: data.title.trim(),
        body: data.body.trim(),
      })
    } catch {
      setSubmitError('No se pudo guardar la publicación. Revisa tu conexión e intenta de nuevo.')
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="form__field">
        {lockedUser ? (
          <>
            <span className="form__label">Autor</span>
            <div className="form__readonly">
              <Avatar name={lockedUser.name} id={lockedUser.id} size="sm" />
              {lockedUser.name}
            </div>
          </>
        ) : (
          <>
            <label className="form__label" htmlFor="post-user">
              Autor
            </label>
            <select
              id="post-user"
              className="form__control"
              aria-invalid={errors.userId ? 'true' : 'false'}
              {...register('userId', { required: 'Selecciona el autor de la publicación' })}
            >
              <option value="">Selecciona un usuario</option>
              {users.map((user) => (
                <option key={user.id} value={String(user.id)}>
                  {user.name}
                </option>
              ))}
            </select>
            <FieldError error={errors.userId} />
          </>
        )}
      </div>

      <div className="form__field">
        <div className="form__label-row">
          <label className="form__label" htmlFor="post-title">
            Título
          </label>
          <span className="form__counter">
            {title.length}/{TITLE_MAX}
          </span>
        </div>
        <input
          id="post-title"
          className="form__control"
          placeholder="Escribe un título claro"
          maxLength={TITLE_MAX}
          aria-invalid={errors.title ? 'true' : 'false'}
          {...register('title', textRules('El título', 5, TITLE_MAX))}
        />
        <FieldError error={errors.title} />
      </div>

      <div className="form__field">
        <div className="form__label-row">
          <label className="form__label" htmlFor="post-body">
            Contenido
          </label>
          <span className="form__counter">
            {body.length}/{BODY_MAX}
          </span>
        </div>
        <textarea
          id="post-body"
          className="form__control"
          placeholder="¿Qué quieres compartir?"
          rows={5}
          maxLength={BODY_MAX}
          aria-invalid={errors.body ? 'true' : 'false'}
          {...register('body', textRules('El contenido', 10, BODY_MAX))}
        />
        <FieldError error={errors.body} />
      </div>

      {submitError && (
        <p className="form__alert" role="alert">
          <Icon name="alert" size={18} />
          {submitError}
        </p>
      )}

      {isEdit && !isDirty && (
        <p className="form__hint">Modifica algún campo para poder guardar los cambios.</p>
      )}

      <div className="form__actions">
        <button type="button" className="btn btn--outline" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </button>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={isSubmitting || (isEdit && !isDirty)}
        >
          {isSubmitting ? 'Guardando...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
