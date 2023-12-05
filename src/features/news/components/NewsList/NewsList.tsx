import React, { FC, useMemo, useCallback } from "react"
import { NewsCard } from ".."
import { MyButton, MyText } from "@components/atoms"
import { useRouter } from "next/navigation"
import { ROUTES } from "src/routes"

interface NewsListProps {
  className?: string
  showButton?: boolean
}

// TODO: CHANGE INTO REAL DATA - INTEGRATION
const dummyNews = [
  {
    title:
      "Selamat Sempurna (SMSM) bakal Tebar Dividen Tahun Depan, Rasio di Atas 45 Persen",
    desc: "Produsen suku cadang kendaraan PT Selamat Sempurna Tbk (SMSM) mengungkap rencana pembagian dividen untuk laba tahun buku 2023.",
    link: "https://www.idxchannel.com/market-news/selamat-sempurna-smsm-bakal-tebar-dividen-tahun-depan-rasio-di-atas-45-persen",
    image:
      "https://img.idxchannel.com/media/500/images/idx/2023/09/08/Saham_Tambang_dengan_Dividen_Yield_Terbesar.jpg",
    published_date: "2023-01-10T15:28:13Z",
    side_name: "CNBC",
    tag: {
      stock: [
        {
          code: "SMSM",
          change_percentage: 1.6043,
        },
      ],
    },
  },
  {
    title: "SMSM Habiskan Belanja Modal Rp126 Miliar di Kuartal III-2023",
    desc: "Eksportir suku cadang kendaraan PT Selamat Sempurna Tbk (SMSM) menyerap anggaran belanja modal (capital expenditure/capex) sebesar Rp126 miliar.",
    link: "https://www.idxchannel.com/market-news/smsm-habiskan-belanja-modal-rp126-miliar-di-kuartal-iii-2023",
    image:
      "https://img.idxchannel.com/media/500/images/idx/2019/10/17/rupiah.jpg",
    published_date: "2023-01-10T15:28:13Z",
    side_name: "Kompas",
    tag: {
      stock: [
        {
          code: "SMSM",
          change_percentage: -0.4808,
        },
      ],
    },
  },
  {
    title:
      "Harga Saham Blue Chip Ini Mulai Naik Ke 2.100-an, Analis Sarankan Beli, Target 3.900",
    desc: "Analis BRI Danareksa Sekuritas Niko Margaronis&nbsp;rekomendasi beli saham EXCL dengan target harga sebesar Rp 3.900 per saham.",
    link: "https://investasi.kontan.co.id/news/harga-saham-blue-chip-ini-mulai-naik-ke-2100-an-analis-sarankan-beli-target-3900",
    image:
      "https://foto.kontan.co.id/7KicHL-4NPo0Posv2CCeDtEahQY=/smart/2023/01/02/1736731295p.jpg",
    published_date: "2023-11-30T07:20:52+07:00",
    side_name: "Kumparan",
    tag: {
      stock: [],
    },
  },
  // Add more objects as needed
]

const NewsList: FC<NewsListProps> = ({ className, showButton = true }) => {
  const router = useRouter()
  const navigateToNews = useCallback(() => {
    router.push(ROUTES.NEWS_LIST)
  }, [router])

  const renderButton = useMemo(() => {
    if (showButton) {
      return (
        <MyButton
          onClick={navigateToNews}
          type="button"
          color="primary"
          variant="teriary"
          size="small"
        >
          Load More News
        </MyButton>
      )
    }
    return <></>
  }, [showButton, navigateToNews])

  return (
    <div className={`w-full ${className}`}>
      <MyText containerStyle="mb-4" variant="heading-lg">
        Top News
      </MyText>
      {dummyNews.map(({ desc, side_name, ...item }, idx) => (
        <NewsCard
          key={idx}
          description={desc}
          source={side_name}
          className="mb-4"
          {...item}
        />
      ))}
      <div className="flex items-center w-full justify-center mt-8">
        {renderButton}
      </div>
    </div>
  )
}

export default NewsList
