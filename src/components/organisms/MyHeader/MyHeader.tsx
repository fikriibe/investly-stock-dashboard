import { MyAvatar, MyText } from "@components/atoms";
import { MySearchInput } from "@components/molecules";
import { localTemp } from "@infra/libs/storage";
import { watchListService } from "@infra/services";
import { WatchlistServiceType } from "@infra/services/watchlist/type";
import { ListGroup } from "flowbite-react";
import { debounce } from "lodash";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useMemo, useState } from "react";

const MyHeader = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { logout } = localTemp.useAuthStore();
  const [focus, setFocus] = useState(false);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { data, mutate } = watchListService.searchIndex.mutation({
    onSettled: () => setIsLoading(false),
  });

  const getData = useMemo(() => debounce(mutate, 300), [mutate]);

  const onSearch = useCallback(
    (value: string) => {
      setSearch(value);
      setIsLoading(true);
      getData({ q: value, perpage: 10, type: "STOCK", page: 1 });
    },
    [getData]
  );

  const renderItemLoading = useCallback(
    (_: unknown, index: number) => (
      <div className="animate-pulse flex gap-2 py-2 px-4 w-full" key={index}>
        <div className="rounded-full bg-neutral-100 w-6 h-6" />
        <div className="h-5 w-10 bg-neutral-100" />
        <div className="h-5 w-full max-w-[300px]  bg-neutral-100" />
      </div>
    ),
    []
  );

  const renderItem = useCallback(
    ({
      code,
      logo_url,
      name,
      id,
    }: WatchlistServiceType.SearchIndex.IndexItem) => (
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
    (
      data: WatchlistServiceType.SearchIndex.IndexItem[],
      isLoading: boolean
    ) => {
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
            data tidak ditemukan
          </MyText>
        );
      }
      return data.map(renderItem);
    },
    [renderItem, renderItemLoading]
  );

  return (
    <div className="flex px-6 py-4 dark:bg-surface justify-between sticky top-0 border-b items-center border-neutral-600 z-40 max-h-16 gap-5">
      <Link href={"/"}>
        <Image
          alt="investly-logo"
          src={"/logo-white.webp"}
          height={"28"}
          width={"106"}
          className="self-center"
        />
      </Link>
      <div className="w-full max-w-lg relative">
        <MySearchInput
          placeholder="Search Asset"
          icon={"search"}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          showReset={!!search}
          handleReset={() => onSearch("")}
        />
        {focus && (!!data || isLoading) && (
          <div className="absolute top-[100%] w-full">
            <ListGroup className="py-2">
              {contentSearch(data?.data ?? [], isLoading)}
            </ListGroup>
          </div>
        )}
      </div>

      <div className="relative">
        <MyAvatar
          type="icon"
          onClick={() => setShowDropdown((prev) => !prev)}
        />
        <div
          className={`h-fit absolute w-40 flex flex-col bg-neutral-700 shadow-2xl rounded-lg right-0 ${
            showDropdown ? "visible" : "hidden"
          }`}
        >
          <button onClick={logout}>
            <MyText containerStyle="px-4 py-4 text-left">Logout</MyText>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyHeader;
