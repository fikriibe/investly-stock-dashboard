import { MyAvatar, MyButton, MyTextInput } from "@components/atoms"
import { zodResolver } from "@hookform/resolvers/zod"
import { userAccountService } from "@infra/services"
import { useEffect, useRef } from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import ProfileContainer from "../container"
import { toast } from "react-toastify"

const Schema = z.object({
    photo_profile: z.any().refine((v) => v instanceof File || v === null, {
        message: "Photo Profile must be a file"
    }),
    name: z.string().min(3).max(255),
})

type SchemaType = z.infer<typeof Schema>

const defaultValues: SchemaType = {
    photo_profile: null,
    name: ""
}

const EditProfile = () => {
    const { data, refetch } = userAccountService.profile.query({}, { enabled: false })
    const { mutate } = userAccountService.updateProfile.mutation({
        onSuccess: () => {
            toast.success("Profile Updated")
            refetch()
        }
    })
    const imageInputRef = useRef<HTMLInputElement>(null)
    const { register, handleSubmit, setValue, control, formState: { errors } } = useForm({
        defaultValues,
        resolver: zodResolver(Schema),
        mode: "onTouched"
    })

    useEffect(() => {
        if (data?.data) {
            setValue('name', data.data.name)
        }
    }, [data?.data, setValue])

    const onSubmit = (data: SchemaType) => mutate(data)
    return (
        <ProfileContainer active={0} >
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-8 max-w-[600px]">
                    <Controller control={control} name="photo_profile" render={({ field: { value, onChange } }) => {
                        const photoUri = value instanceof File ? URL.createObjectURL(value) : data?.data.photo_profile?.full_path || ''
                        return (
                            <div className="flex gap-6 items-center">
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={imageInputRef}
                                    hidden
                                    onChange={(e) => {
                                        const file = e.target.files?.[0]
                                        if (file) {
                                            onChange(file)
                                        }
                                    }}
                                    max={1}
                                />
                                <MyAvatar size="xxl" type="photo" source={photoUri} className="object-cover" />
                                <div className="flex gap-3">
                                    <MyButton type="button" variant="secondary" onClick={() => imageInputRef.current?.click()}>
                                        Upload Photo
                                    </MyButton>
                                    <MyButton type="button" variant="teriary" onClick={() => {
                                        if (imageInputRef.current) {
                                            imageInputRef.current.value = ''
                                        }
                                        setValue('photo_profile', null)
                                    }}>
                                        Remove Photo
                                    </MyButton>
                                </div>
                            </div>
                        )
                    }} />
                    <MyTextInput label="Name" placeholder="Your Name" {...register('name')} errorText={errors.name?.message} />
                    <MyTextInput label="Email" placeholder="Your Email" disabled value={data?.data.email} />
                    <MyButton containerStyle="self-end" type="submit">
                        Save Profile
                    </MyButton>
                </div>
            </form>

        </ProfileContainer>
    )
}



export default EditProfile