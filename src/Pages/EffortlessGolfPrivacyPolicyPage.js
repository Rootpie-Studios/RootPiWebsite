import React from "react";
import ReactMarkdown from "react-markdown";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import logo from "../images/LogoTextTransBlack.png";
import "../css/privacy_policy.css";

// The site's default paragraph colour is too dark to read on the black page.
const ReadableParagraph = ({ children }) => (
  <p style={{ color: "#fff" }}>{children}</p>
);

function EffortlessGolfPrivacyPolicyPage() {
  const privacyPolicyMarkdown = `
  **Privacy policy for Effortless Golf**

  Published on December 25, 2026. Effortless Golf is an app from RootPi AB.

  **Short version**

  We do not collect any personal data. There is no account, no advertising and no tracking. Everything you enter stays on your phone.

  **What the app stores on your phone**

  - Your playing level, club distances and settings
  - Your scores, putts and hole plans
  - TrackMan data, if you choose to import it

  This information is saved only on your device. It is not sent to us or to anyone else, and we cannot see it. If you back up your phone, for example with iCloud, the app's data may be part of that backup, which is handled by Apple. The data on your phone is removed when you delete the app.

  **Location**

  GPS is off until you turn it on in the hole menu. The app then asks for permission and uses your position to show where you are on the hole and to plan the hole from there. Your position is not saved and never leaves your phone. You can withdraw permission at any time in the iPhone's Settings.

  **Children**

  The app does not collect data from anyone, including children.

  **Changes**

  If a later version starts to handle data in another way, we will update this page before that version is released.

  **Contact**

  Questions: [info@rootpi.se](mailto:info@rootpi.se)

  ---

  **Effortless Golf プライバシーポリシー**

  公開日：2026年12月25日　Effortless Golfは、RootPi ABが提供するアプリです。

  **要点**

  個人情報は一切収集しません。会員登録、広告、トラッキングはありません。入力した内容は、すべてお使いのスマートフォンの中だけに保存されます。

  **スマートフォンに保存される内容**

  - プレーのレベル、クラブの飛距離、設定
  - スコア、パット数、ホールの攻め方
  - TrackManのデータ（読み込んだ場合のみ）

  これらは端末の中だけに保存され、当社や第三者に送信されることはなく、当社が見ることもできません。iCloudなどでスマートフォンをバックアップしている場合は、アプリのデータがバックアップに含まれることがあり、その取り扱いはAppleによります。アプリを削除すると、端末内のデータも削除されます。

  **位置情報**

  GPSは、ホール画面のメニューでオンにするまで使用しません。オンにすると許可を確認したうえで、ホール上の現在地の表示と、そこからの攻め方の計算だけに使用します。位置情報は保存されず、端末の外に送信されることもありません。許可は、iPhoneの「設定」からいつでも取り消せます。

  **お子様について**

  お子様を含め、どなたからもデータを収集しません。

  **変更**

  今後のバージョンでデータの取り扱いを変更する場合は、公開前にこのページを更新します。

  **お問い合わせ**

  [info@rootpi.se](mailto:info@rootpi.se)
  `;

  return (
    <div className="App">
      <Header
        subtitle={<img className="header-image-container" src={logo} alt="" />}
      />
      <main>
        <div>
          <div
            className="about-container markdown-content"
            style={{ padding: "24px" }}
          >
            <ReactMarkdown components={{ p: ReadableParagraph }}>
              {privacyPolicyMarkdown}
            </ReactMarkdown>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default EffortlessGolfPrivacyPolicyPage;
