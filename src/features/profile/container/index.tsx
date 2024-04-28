import { MyText } from '@components/atoms'
import MyTabsExternal from '@components/molecules/tabs-external/TabsExternal'
import { useRouter } from 'next/router'
import React from 'react'

type Props = {
    active: number
    children: React.ReactNode
}


const TabsData = [
    { title: "Edit Profile", path: "/profile" },
    { title: "My Subscription", path: "/profile/subscription" }
]

const ProfileContainer = ({ active, children }: Props) => {
    const { push } = useRouter()


    return (
        <div className="mx-6 my-4">
            <MyText variant="heading-xl" textClass="mb-4">
                My Account
            </MyText>
            <MyTabsExternal
                active={active}
                onActiveTabChange={(index) => {
                    push(TabsData[index].path)
                }}
                tabs={TabsData.map(({ title }) => title)}
            />
            {children}
        </div>
    )
}

export default ProfileContainer