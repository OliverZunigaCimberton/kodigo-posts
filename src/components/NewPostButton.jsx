import { useState } from 'react'
import { usePosts } from '../hooks/usePosts'
import { useToast } from '../hooks/useToast'
import { useUsers } from '../hooks/useUsers'
import Icon from './Icon'
import Modal from './Modal'
import PostForm from './PostForm'

// Con userId el autor queda fijo (vista de detalle); sin él se elige en el formulario
export default function NewPostButton({ userId, onCreated }) {
  const { users } = useUsers()
  const { createPost } = usePosts()
  const { showToast } = useToast()
  const [isOpen, setIsOpen] = useState(false)

  const handleCreate = async (newPost) => {
    const post = await createPost(newPost)
    setIsOpen(false)
    showToast(`Publicación #${post.id} creada correctamente`)
    onCreated?.()
  }

  return (
    <>
      <button
        type="button"
        className="btn btn--primary"
        onClick={() => setIsOpen(true)}
        disabled={users.length === 0}
      >
        <Icon name="plus" size={18} />
        Nueva publicación
      </button>

      {isOpen && (
        <Modal title="Nueva publicación" onClose={() => setIsOpen(false)}>
          <PostForm
            users={users}
            defaultValues={userId ? { userId: String(userId) } : undefined}
            lockUser={Boolean(userId)}
            submitLabel="Publicar"
            onSubmit={handleCreate}
            onCancel={() => setIsOpen(false)}
          />
        </Modal>
      )}
    </>
  )
}
