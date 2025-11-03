'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { type Deal, dealSchema } from '@/utils/schemas'
import { formHandlerAction } from '../_actions/form-handler'

function DealForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(dealSchema),
    defaultValues: { name: '', link: '', couponCode: '', discount: 10 },
    mode: 'onBlur',
  })

  const onSubmit = async (deal: Deal) => {
    const { successMsg } = await formHandlerAction(deal)
    if (successMsg) {
      toast.success(successMsg)
      reset()
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-y-4">
        <div>
          <label className="block " htmlFor="name">
            Name
          </label>
          <input
            type="text"
            aria-required
            className="w-full p-2 rounded-md text-gray-500"
            {...register('name')}
          />
          <div className="h-8">
            {errors?.name && (
              <small className="text-red-400">{errors.name?.message}</small>
            )}
          </div>
        </div>
        <div>
          <label className="block " htmlFor="link">
            Link (must start with https://)
          </label>
          <input
            type="text"
            aria-required
            className="w-full p-2 rounded-md text-gray-500"
            {...register('link')}
          />
          <div className="h-8">
            {errors?.link && (
              <small className="text-red-400">{errors.link?.message}</small>
            )}
          </div>
        </div>
        <div>
          <label className="block " htmlFor="couponCode">
            Coupon Code
          </label>
          <input
            type="text"
            aria-required
            className="w-full p-2 rounded-md text-gray-500"
            {...register('couponCode')}
          />
          <div className="h-8">
            {errors?.couponCode && (
              <small className="text-red-400">
                {errors.couponCode?.message}
              </small>
            )}
          </div>
        </div>
        <div>
          <label className="block " htmlFor="discount">
            Discount (%)
          </label>
          <input
            type="number"
            aria-required
            className="w-full p-2 rounded-md text-gray-500"
            {...register('discount')}
          />
          <div className="h-8">
            {errors?.discount && (
              <small className="text-red-400">{errors.discount?.message}</small>
            )}
          </div>
        </div>
        <button
          className="bg-blue-500 py-2 px-4 rounded-md w-full hover:bg-blue-700"
          type="submit"
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </form>
  )
}

export default DealForm
