import type { TableRow } from '../../interfaces/TableRow.interface';
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from '../../scripts/categoryApi';
import { useCategoryStore } from '../../store/categoryStore';
import { handleInputChange } from './category.utils';

export const useCategoryHandlers = () => {
  const {
    form,
    editForm,
    editingId,
    fetchAll,
    setForm,
    setEditForm,
    setEditingId,
    setShowModal,
    setShowEditModal,
    setSelectedItem,
  } = useCategoryStore();

  const handleCreateCategory = async () => {
    const name = form.name.trim();
    if (!name) {
      alert('⚠️ Vui lòng nhập tên danh mục');
      return;
    }

    try {
      await createCategory({ name });
      alert('✅ Đã thêm danh mục');
      setForm({ name: '' });
      setShowModal(false);
      await fetchAll();
    } catch (err) {
      alert('❌ Thêm danh mục thất bại');
      console.error(err);
    }
  };

  const handleUpdateCategory = async () => {
    const name = editForm.name.trim();
    if (!name || !editingId) {
      alert('⚠️ Thiếu tên hoặc ID');
      return;
    }

    try {
      await updateCategory(editingId, { name });
      alert('✅ Cập nhật danh mục thành công');
      setShowEditModal(false);
      setEditingId(null);
      await fetchAll();
    } catch (err) {
      alert('❌ Cập nhật thất bại');
      console.error(err);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    const confirm = window.confirm('Bạn có chắc muốn xoá danh mục này?');
    if (!confirm) return;

    try {
      await deleteCategory(id);
      alert('✅ Đã xoá danh mục');
      setSelectedItem(null);
      await fetchAll();
    } catch (err) {
      alert('❌ Xoá thất bại');
      console.error(err);
    }
  };

  const handleStartEdit = (item: TableRow) => {
    handleInputChange('name', item.name || '', editForm, setEditForm);
    setEditingId(item._id?.toString() ?? null);
    setShowEditModal(true);
  };

  return {
    handleCreateCategory,
    handleUpdateCategory,
    handleDeleteCategory,
    handleStartEdit,
  };
};
