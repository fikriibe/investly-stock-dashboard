import { MyLayoutUser } from '@components/template'
import EditProfile from '@features/profile/edit'
import React from 'react'

const Page = () => {
    return (
        <MyLayoutUser title="Edit Profile" desc="Edit Profile Page">
            <EditProfile />
        </MyLayoutUser>
    )
}

export default Page