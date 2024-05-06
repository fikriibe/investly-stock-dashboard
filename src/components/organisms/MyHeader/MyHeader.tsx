import { MyAvatar, MyButton, MyText } from "@components/atoms";
import { MySearchInput } from "@components/molecules";
import { localTemp } from "@infra/libs/storage";
import { stockService, userAccountService } from "@infra/services";
import { StockType } from "@infra/services/stock/type";
import { ListGroup } from "flowbite-react";
import { debounce } from "lodash";
import Image from "next/image";
import { useCallback, useMemo, useState } from "react";
import { useClickOutside } from "src/hooks/useClickOutside";

const MyHeader = () => {


  const [focus, setFocus] = useState(false);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { componentRef } = useClickOutside(() => setFocus(false));


  const { data, mutate } = stockService.stockList.mutation({
    onSettled: () => setIsLoading(false),
  });

  const getData = useMemo(() => debounce(mutate, 300), [mutate]);



  const onSearch = useCallback(
    (value: string) => {
      setSearch(value);
      if (value) {
        setFocus(true);
        setIsLoading(true);
        getData({ q: value, perpage: 10, type: "STOCK", page: 1 });
      } else {
        setFocus(false);
        setIsLoading(false);
        getData({ q: "", perpage: 10, type: "STOCK", page: 1 });
      }
    },
    [getData]
  );

  const renderItemLoading = useCallback(
    (_: unknown, index: number) => (
      <div className="animate-pulse flex gap-2 py-2 px-4 w-full" key={index}>
        <div className="rounded-full bg-neutral-500 w-6 h-6" />
        <div className="h-5 w-10 bg-neutral-500" />
        <div className="h-5 w-full max-w-[300px]  bg-neutral-500" />
      </div>
    ),
    []
  );

  const renderItem = useCallback(
    ({ code, logo_url, name, id }: StockType.StockList.IndexItem) => (
      <ListGroup.Item key={id} href={`/stock/${code}`}>
        <div className="rounded-full w-6 h-6 overflow-hidden">
          <Image src={logo_url} alt="" width={24} height={24} />
        </div>
        <MyText
          variant="paragraph-md"
          color="text-primary-300"
          textClass="mx-2 uppercase"
        >
          {code}
        </MyText>
        <MyText variant="paragraph-md">{name}</MyText>
      </ListGroup.Item>
    ),
    []
  );

  const contentSearch = useCallback(
    (data: StockType.StockList.IndexItem[], isLoading: boolean) => {
      if (isLoading) {
        return Array(5).fill("").map(renderItemLoading);
      }

      if (!data.length) {
        return (
          <MyText
            variant="paragraph-md"
            textClass="text-center py-5"
            color="text-neutral-300"
          >
            Data tidak ditemukan
          </MyText>
        );
      }
      return data.map(renderItem);
    },
    [renderItem, renderItemLoading]
  );

  return (
    <div className="flex px-6 py-4 dark:bg-surface justify-between border-b items-center border-neutral-600 z-40 max-h-16 gap-5 header">
      <div className="w-full max-w-lg relative" ref={componentRef}>
        <MySearchInput
          placeholder="Search Asset"
          icon={"search"}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          showReset={!!search}
          handleReset={() => onSearch("")}
        />
        {focus && (!!data || isLoading) && (
          <div className="absolute top-[100%] w-full bg-neutral-700">
            <ListGroup className="py-2 bg-neutral-700">
              {contentSearch(data?.data ?? [], isLoading)}
            </ListGroup>
          </div>
        )}
      </div>
      <MyHeaderMenu />
    </div>
  );
};

const MyHeaderMenu = () => {
  const { data } = userAccountService.profile.query({}, { enabled: false });
  const { componentRef: profileBarRef } = useClickOutside(() =>
    setShowDropdown(false)
  );
  const [showDropdown, setShowDropdown] = useState(false);


  const { logout } = localTemp.useAuthStore();

  const { name, email, photo_profile } = data?.data || {};

  return <div className="relative flex items-center gap-3" ref={profileBarRef}>
    <MyButton variant="link" onClick={() => setShowDropdown((prev) => !prev)}>
      <MyAvatar type="photo" className="object-cover" size="lg" source={photo_profile?.full_path ?? ""} />
      <MyText>
        {name?.match(/^\w*/)}
      </MyText>
    </MyButton>

    {showDropdown && (
      <div
        className={
          "h-fit absolute w-[240px] flex flex-col bg-neutral-700 shadow-2xl rounded-lg right-0 top-6 [&>div]:px-5 [&>div]:flex [&>div]:flex-col"
        }
      >
        <div className="border-b border-b-neutral-600 py-4 gap-3">
          <MyText variant="heading-lg">
            Account
          </MyText>
          <div className="grid gap-2 items-center grid-cols-4">
            <MyAvatar size="lg" source={photo_profile?.full_path ?? ""} type="photo" className="object-cover" />
            <div className="col-span-3">
              <MyText variant="heading-sm" textClass="mb-1">
                {name || "-"}
              </MyText>
              <MyText variant="paragraph-md" textClass="truncate">
                {email}
              </MyText>
            </div>
          </div>
        </div>
        <div className="border-b border-b-neutral-600 py-2">
          <MyButton variant="link" containerStyle="w-full flex" href="/profile">
            Edit Profile
          </MyButton>
        </div>
        <div className="py-2">
          <MyButton variant="link" containerStyle="w-full flex" onClick={logout}>
            Logout
          </MyButton>
        </div>
      </div>
    )}
  </div>
}

export default MyHeader;
