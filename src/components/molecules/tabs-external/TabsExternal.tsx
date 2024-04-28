import { Tabs, TabsComponent, TabsRef } from 'flowbite-react'
import React, { useEffect, useRef } from 'react'
import { tabThemes } from '../tabs/config'

type Props = {
    active: number
    onActiveTabChange: (index: number) => void
    tabs: string[]
}

const MyTabsExternal = ({ active, onActiveTabChange, tabs }: Props) => {
    const ref = useRef<TabsRef>(null)
    const once = useRef(false)

    useEffect(() => {
        if (ref.current) {
            ref.current.setActiveTab(active)
        }
    }, [active])

    const handleActiveTabChange = (index: number) => {
        if (!once.current) {
            once.current = true
            return
        }
        onActiveTabChange(index)
    }

    return (
        <TabsComponent
            theme={tabThemes}
            aria-label="Default tabs"
            style="underline"
            ref={ref}
            data-testid="my-tabs"
            onActiveTabChange={handleActiveTabChange}
        >
            {!!tabs?.length ? (
                tabs.map((title, idx) => (
                    <Tabs.Item key={idx} title={title} onClick={() => console.log('test')} />
                ))
            ) : (
                null
            )}
        </TabsComponent>
    )
}

export default MyTabsExternal