# 🦠 COVID-19 Canli Takip Haritasi

![](Screen.gif)

React, Redux Toolkit ve Vite ile gelistirilmis interaktif COVID-19 takip uygulamasi. Uygulama genel vaka istatistiklerini gosterir, dunya haritasi uzerinden ulke secmeye izin verir ve secilen ulkeye ait detay verilerini kartlar halinde sunar.

## ✨ Ozellikler

- Global COVID-19 toplam vaka, aktif vaka ve vefat istatistikleri
- Interaktif dunya haritasi ile ulke secimi
- Ulke detay sayfasinda vaka, olum, nufus, baskent, para birimi ve bayrak bilgileri
- Yuklenme ve hata durumlari icin ayrilmis UI bilesenleri
- React Router ile ana sayfa ve ulke detay sayfasi yonetimi
- Redux Toolkit `createAsyncThunk` ile asenkron veri cekme
- Jest ve Testing Library ile unit test altyapisi

## 🛠️ Kullanilan Teknolojiler

- React 18
- Vite
- Redux Toolkit
- React Redux
- React Router DOM
- Axios
- Tailwind CSS
- React Simple Maps
- Millify
- Jest
- Testing Library

````

## 📁 Proje Yapisi

```txt
src
|-- assets
|   `-- images
|-- components
|   |-- error
|   |-- header
|   `-- loader
|-- pages
|   |-- detail
|   `-- home
|-- redux
|   |-- actions.js
|   |-- detail-slice.js
|   `-- store.js
|-- utils
|   |-- api.js
|   `-- constants.js
`-- __tests__

````

## 🧪 Testler

Testler Jest ve React Testing Library ile yazilmistir. Test dosyalari `src/__tests__` klasorunde bulunur.

## 🌐 English Summary

COVID-19 Live Tracking Map is a React and Vite application that displays global COVID-19 statistics and lets users explore country-specific data through an interactive world map. It uses Redux Toolkit for detail page state management, Axios for API requests, React Router for navigation, Tailwind CSS for styling, and Jest with Testing Library for unit tests.
