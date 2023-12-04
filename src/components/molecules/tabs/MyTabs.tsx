import React, { forwardRef, Ref } from "react"
import { Tabs, TabsComponent, TabsProps, TabsRef } from "flowbite-react"
import { tabThemes } from "./config"

type ChildItemTabs = {
  title: string
  children: React.ReactNode
}

export type ItemTabs = ChildItemTabs[]

interface MyTabsProps extends TabsProps {
  data: ItemTabs
}

const MyTabs = forwardRef(
  ({ data, ...props }: MyTabsProps, ref: Ref<TabsRef>) => {
    return (
      <TabsComponent
        theme={tabThemes}
        aria-label="Default tabs"
        style="underline"
        ref={ref}
        data-testid="my-tabs"
        {...props}
      >
        {!!data?.length ? (
          data.map(({ children, title }, idx) => (
            <Tabs.Item key={idx} title={title}>
              {children}
            </Tabs.Item>
          ))
        ) : (
          <></>
        )}
      </TabsComponent>
    )
  }
)

MyTabs.displayName = "MyTabs"

export default MyTabs
