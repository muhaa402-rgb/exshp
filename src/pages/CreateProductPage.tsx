import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  useAddProductMutation,
  useGetCategoriesQuery,
} from '../features/products/productsApi';

const productSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Название должно быть не короче 3 символов')
    .max(60, 'Название должно быть не длиннее 60 символов'),
  price: z
    .number({ message: 'Введите число' })
    .positive('Цена должна быть больше 0'),
  category: z.string().min(1, 'Выберите категорию'),
  description: z
    .string()
    .trim()
    .min(20, 'Описание должно быть не короче 20 символов'),
});

type ProductFormValues = z.infer<typeof productSchema>;

export function CreateProductPage() {
  const navigate = useNavigate();
  const { data: categories } = useGetCategoriesQuery();
  const [addProduct, { isLoading, isError }] = useAddProductMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: '',
      price: 0,
      category: '',
      description: '',
    },
  });

  const onSubmit = async (values: ProductFormValues) => {
    await addProduct(values).unwrap();
    navigate('/');
  };

  return (
    <main style={{ padding: '16px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Новый товар</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Название
          <input type="text" {...register('title')} style={{ padding: '8px' }} />
          {errors.title && (
            <span style={{ color: 'crimson', fontSize: '14px' }}>
              {errors.title.message}
            </span>
          )}
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Цена ($)
          <input
            type="number"
            step="0.01"
            {...register('price', { valueAsNumber: true })}
            style={{ padding: '8px' }}
          />
          {errors.price && (
            <span style={{ color: 'crimson', fontSize: '14px' }}>
              {errors.price.message}
            </span>
          )}
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Категория
          <select {...register('category')} style={{ padding: '8px' }}>
            <option value="">Выберите категорию</option>
            {categories?.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.category && (
            <span style={{ color: 'crimson', fontSize: '14px' }}>
              {errors.category.message}
            </span>
          )}
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Описание
          <textarea
            rows={4}
            {...register('description')}
            style={{ padding: '8px' }}
          />
          {errors.description && (
            <span style={{ color: 'crimson', fontSize: '14px' }}>
              {errors.description.message}
            </span>
          )}
        </label>

        {isError && (
          <p style={{ color: 'crimson', margin: 0 }}>
            Ошибка при создании товара, Попробуйте снова
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || isLoading}
          style={{ padding: '10px' }}
        >
          {isSubmitting || isLoading ? 'Сохранение...' : 'Создать товар'}
        </button>
      </form>
    </main>
  );
}
