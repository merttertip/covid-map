import { render, screen, waitFor } from "@testing-library/react";
import Statistics from "../pages/home/statistics";
import { mockStatisticsData } from "../utils/constants";

/*
 ! Mock
 * Yazdığımız testler kesinlikle api sitekleri gibi dış etkenlerden tamamen bağımsız olmalı, yani api'dan gelicek olan cevap testin sonucunu etkilememeli

 * Yani "api'dan yanıt geliyor mu" testi değil, "api'dan bu yanıt gelince arayüz güncelleniyor mu" testi yazarız

 * API isteğini atan fonksiyonu "mock'layıp" bu sayede api'ın döndüreceği cevabı test içerisinde biz belirleyeceğiz
*/

// 1) mocklamak istediğimiz değişkeni import ederiz
import { totalApi } from "../utils/api";

// 2) api isteğini atan get fonksiyonun yerine sahte bir test fonksiyonu koyalım
jest.mock("../utils/api", () => ({ totalApi: { get: jest.fn() } }));

test("bileşen render olduğunda api isteği atılır ve ekrana loader gelir", () => {
  // mock'ladığımız fonksiyon çağrıldığı zaman hangi değeri return ediceğini belirle
  totalApi.get.mockReturnValue(new Promise(() => {}));

  // bileşeni render et
  render(<Statistics />);

  // api isteğini atan fonksiyon çalıştı mı?
  expect(totalApi.get).toHaveBeenCalledWith("/reports/total");

  // ekrana loader geldi mi?
  screen.getByTestId("loader");
});

test("api den hata gelirse ekrana hata mesajı gelir ", async () => {
  // mock'ladığımız fonksiyon çağrıldığı zaman hangi değeri return ediceğini belirle
  totalApi.get.mockRejectedValue(new Error("Üzgünüz bir hata oluştu"));

  // bileşeni render et
  render(<Statistics />);

  // belirli bir sürenin ardından ekrana hata mesajı geliyor mu kontrol et
  // waitFor: fonksiyonda verilen olay gerçekleşene kadar bir süre bekler
  // ekranda hata mesajı var mı
  await waitFor(() => screen.getByText("Üzgünüz bir hata oluştu"));
});

test("api den veri gelirse ekrana istatislikler gelir", async () => {
  // mock'ladığımız fonksiyon çağrıldığı zaman hangi değeri return ediceğini belirle
  totalApi.get.mockResolvedValue({ data: mockStatisticsData });

  // bileşeni render et
  render(<Statistics />);

  // api isteğinin atılmasını bekle
  await waitFor(() => expect(totalApi.get).toHaveBeenCalled());

  // ekrana veriler geldi mi
  screen.getByText("Toplam Vaka");
  screen.getByText("Toplam Vefat");
  screen.getByText("Aktif Vaka");
});
