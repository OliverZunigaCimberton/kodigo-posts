import { useState } from 'react'
import { usePosts } from '../hooks/usePosts'
import { useToast } from '../hooks/useToast'
import { useUsers } from '../hooks/useUsers'
import ConfirmDialog from './ConfirmDialog'
import Modal from './Modal'
import PostCard from './PostCard'
import PostForm from './PostForm'

export default function PostList({ posts, showAuthor = true, emptyState }) {
  const { users, getUserById } = useUsers()
  const { updatePost, deletePost } = usePosts()
  const { showToast } = useToast()
  const [editingPost, setEditingPost] = useState(null)
  const [deletingPost, setDeletingPost] = useState(null)

  if (posts.length === 0) return emptyState

  const handleUpdate = async (changes) => {
    await updatePost(editingPost, changes)
    setEditingPost(null)
    showToast(`Publicación #${editingPost.id} actualizada correctamente`)
  }

  const handleDelete = async () => {
    await deletePost(deletingPost)
    setDeletingPost(null)
    showToast(`Publicación #${deletingPost.id} eliminada correctamente`)
  }

  return (
    <>
      <div className="post-grid">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            author={getUserById(post.userId)}
            showAuthor={showAuthor}
            onEdit={setEditingPost}
            onDelete={setDeletingPost}
          />
        ))}
      </div>

      {editingPost && (
        <Modal title={`Editar publicación #${editingPost.id}`} onClose={() => setEditingPost(null)}>
          <PostForm
            users={users}
            defaultValues={{
              userId: String(editingPost.userId),
              title: editingPost.title,
              body: editingPost.body,
            }}
            lockUser={!showAuthor}
            isEdit
            submitLabel="Guardar cambios"
            onSubmit={handleUpdate}
            onCancel={() => setEditingPost(null)}
          />
        </Modal>
      )}

      {deletingPost && (
        <ConfirmDialog
          title="Eliminar publicación"
          message={`¿Seguro que quieres eliminar «${deletingPost.title}»? Esta acción no se puede deshacer.`}
          confirmLabel="Sí, eliminar"
          onConfirm={handleDelete}
          onCancel={() => setDeletingPost(null)}
        />
      )}
    </>
  )
}
