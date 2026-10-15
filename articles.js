// Beauty DO ノート:記事データ
// 出典は米国皮膚科学会(AAD)関連の査読論文、Statista、Euromonitor International、
// Grand View Research、EU公式規制文書、PMC(PubMed Central)掲載の査読付き論文などの
// 信頼できる情報源から選定しています。
//
// date は "YYYY-MM-DD" 形式。表示形式は config.js の SITE_CONFIG.dateFormat で
// 一括変更できます(この配列の日付そのものは変更していません)。
// このファイルは admin-server.js のWeb管理画面(http://localhost:5055/)から編集・生成されます。

const ARTICLES = [
  {
    title: "SPF50なのに焼ける?その差、塗る量のせいかもしれません",
    date: "2026-09-05",
    conclusion: "SPFの数値通りの効果を得るには、多くの人が実際に塗っている量よりずっと多い日焼け止めが必要です。",
    body: "「ちゃんとSPF50を塗ったのに焼けた」という経験、ありませんか?実はSPFの数値は、規定量(1平方センチあたり2mg)をきちんと塗った場合のテスト結果です。SPF15でUVBの約93%、SPF30で約96〜97%、SPF50で約98%、SPF100でも約99%と、実は数値が上がるほど効果の伸びしろは小さくなっていきます。それでも数値にこだわる理由は、多くの人が実際には規定量の半分以下しか塗っていないから。半分の量では、SPF50でも体感的にはSPF20〜30程度まで効果が落ちてしまうのです。さらに面白いのは、国によって認可されているUV吸収剤の数が違うこと。EUでは34種類のUV吸収剤が認可されているのに対し、米国は16種類にとどまります。日本や韓国では「PA」という別の指標でUVA(シワやたるみの原因になる波長)への強さを表しており、SPFだけでは分からない情報を補っています。塗る量と塗り直しの頻度こそが、実は成分選び以上に効果を左右するポイントかもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:SPFの数値とUVBカット率の関係</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>SPF</th><th>UVBカット率</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>15</td><td class=\"num\">約93%</td></tr>\n              <tr><td>30</td><td class=\"num\">約96〜97%</td></tr>\n              <tr><td>50</td><td class=\"num\">約98%</td></tr>\n              <tr><td>100</td><td class=\"num\">約99%</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:Cureus「Global Perspectives on Regional Sun Protection Factor (SPF) Requirements」</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:地域別の認可UV吸収剤 数</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">EU</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">34種類</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">米国</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:47%\"></span></span>\n            <span class=\"bar-value\">16種類</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:EWG's Guide to Sunscreens「Do other countries have better sunscreens than the U.S.?」</p>\n      </div>\n    ",
    sources: [
      { label: "Cureus「Global Perspectives on Regional Sun Protection Factor (SPF) Requirements: Scientific and Regulatory Insights」", url: "https://www.cureus.com/articles/459797-global-perspectives-on-regional-sun-protection-factor-spf-requirements-scientific-and-regulatory-insights" },
      { label: "EWG's Guide to Sunscreens「Do other countries have better sunscreens than the U.S.?」", url: "https://www.ewg.org/sunscreen/report/do-other-countries-have-better-sunscreens-than-the-u-s/" }
    ]
  },
  {
    title: "「効く成分」を科学的に検証:レチノール・ビタミンC・ナイアシンアミドの実力",
    date: "2026-09-05",
    conclusion: "定番のスキンケア成分は、それぞれ異なる作用のしくみで臨床試験による裏付けを持っています。",
    body: "スキンケア成分は数え切れないほどありますが、実際に臨床試験で効果が確認されているものは限られています。レチノールは肌のコラーゲンを分解する酵素(MMP)の働きを抑えつつ、コラーゲンの生成を促す仕組みが報告されています。ビタミンCは紫外線でできる活性酸素を消去する抗酸化物質で、10%濃度の美容液を12週間使った臨床試験では、シワの減少と真皮のコラーゲン増加が確認されました。ナイアシンアミドは細胞のエネルギー代謝やDNA修復に関わるNAD⁺という物質のもとになる成分で、5%濃度で12週間使用した臨床試験では、小じわ・色素沈着・赤み・弾力の見た目の改善が報告されています。ヒアルロン酸は自分の重さの1000倍もの水を抱え込める成分で、8週間の使用で角質層の水分保持とバリア機能の指標が改善したという報告もあります。「なんとなく良さそう」ではなく、それぞれの成分がどんな仕組みで、どのくらいの期間で効果を示すのかを知っておくと、選び方の解像度がぐっと上がります。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:主要成分と臨床試験で報告された変化</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>成分</th><th>主な作用</th><th>報告された変化</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>レチノール</td><td>コラーゲン分解抑制・生成促進</td><td>シワ・ハリの改善</td></tr>\n              <tr><td>ビタミンC(10%)</td><td>抗酸化・コラーゲン生成促進</td><td>12週間でシワ減少</td></tr>\n              <tr><td>ナイアシンアミド(5%)</td><td>NAD⁺産生・DNA修復支援</td><td>12週間で色素沈着・赤み改善</td></tr>\n              <tr><td>ヒアルロン酸</td><td>自重の1000倍の保水</td><td>8週間で水分保持改善</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:PMC「Mechanistic Basis and Clinical Evidence for the Applications of Nicotinamide」ほか</p>\n      </div>\n    ",
    sources: [
      { label: "PMC「Mechanistic Basis and Clinical Evidence for the Applications of Nicotinamide (Niacinamide) to Control Skin Aging and Pigmentation」", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8389214/" },
      { label: "MDPI「Clinical and Instrumental Evaluation of the Anti-Aging Effectiveness of a Cream Based on Hyaluronic Acid and Vitamin C」", url: "https://www.mdpi.com/2079-9284/12/4/177" }
    ]
  },
  {
    title: "K-beautyはなぜ止まらない?世界が熱狂する韓国コスメの正体",
    date: "2026-09-05",
    conclusion: "韓国コスメの輸出額は2025年に5年連続で過去最高を更新しており、世界的なブームは一過性ではなさそうです。",
    body: "「K-beautyはもう一段落したのでは」と思いきや、数字を見るとむしろ勢いは増しています。2025年の韓国コスメの輸出額は102億ドルに達し、前年比21.4%増と5年連続で過去最高を更新しました。市場規模の推計は調査会社によって幅があり、韓国製コスメに絞った推計では120億〜160億ドル程度、K-beauty的な処方や世界中のインスパイア商品まで含めた広い定義では1000億ドルを超える推計も出ています。この差自体が、K-beautyがもはや「韓国製品」という枠を超えて、ひとつの美容スタイルとして世界中のブランドに取り入れられていることを物語っています。成長を後押ししているのは、SNSでのバイラルな広がりと、消費者のスキンケアへの意識の高まり。10ステップスキンケアのような手厚いルーティン文化や、シートマスク、発酵成分、独自のテクスチャー開発力などが、世界の消費者に「新しい体験」として刺さり続けているのが背景にあります。ある予測では、2030年までに市場は210億ドル規模に達し、今よりさらに36%拡大するとも見込まれています。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:韓国コスメ輸出額の推移(推計)</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">2024年</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:84%\"></span></span>\n            <span class=\"bar-value\">約84億ドル</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">2025年</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">102億ドル</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">2030年(予測)</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">約210億ドル規模へ</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:Euromonitor International「K-Beauty Growth Hits $15 Billion as Global Demand Surges」(2024年輸出額は前年比21.4%増から逆算した概算)</p>\n      </div>\n    ",
    sources: [
      { label: "Euromonitor International「K-Beauty Growth Hits $15 Billion as Global Demand Surges」", url: "https://www.euromonitor.com/newsroom/press-releases/august-2026/k-beauty-global-growth-beauty-market-2026" },
      { label: "IMARC Group「K-Beauty Products Market Size, Share & Growth Forecast」", url: "https://www.imarcgroup.com/k-beauty-products-market" }
    ]
  },
  {
    title: "引き算の美容、日本の「J-beauty」哲学が世界で注目される理由",
    date: "2026-09-05",
    conclusion: "J-beautyは「治す」より「防ぐ」を軸にした引き算のスキンケア哲学で、世界の美容トレンドにも影響を与えています。",
    body: "10ステップの手厚いK-beautyルーティンが話題になる一方、じわじわと世界で注目を集めているのが日本発の「J-beauty」です。最大の特徴は、ダメージが起きてから対処するのではなく、そもそもダメージを起こさせない「予防」を軸に置いていること。たくさんの製品を重ねるのではなく、質の良い少数の製品を、肌本来の働きに寄り添う形で使うミニマルな考え方が土台にあります。米・緑茶・酒粕などの発酵成分を取り入れた処方や、ダブル洗顔の文化、日常的に紫外線対策をする習慣なども、実はJ-beauty由来として世界のトレンドに広がってきた経緯があります。派手な「10ステップ」ではなく、地味だけれど毎日続けられる「儀式」としてスキンケアを捉える感覚こそが、情報過多で疲れてしまった海外の消費者にとって新鮮に映っているようです。「足す」美容と「引く」美容、どちらが正解ということではなく、自分の肌と生活リズムに合った哲学を選ぶという視点が、これからのスキンケア選びには欠かせません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:J-beautyとK-beautyの哲学の違い(傾向)</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th></th><th>J-beauty</th><th>K-beauty</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>基本姿勢</td><td>予防・引き算</td><td>多層ケア・足し算</td></tr>\n              <tr><td>ルーティン</td><td>少数の高品質アイテム</td><td>10ステップなど手厚いケア</td></tr>\n              <tr><td>代表的な成分</td><td>米・緑茶・酒粕などの発酵成分</td><td>カタツムリ・シカ・シートマスクなど</td></tr>\n              <tr><td>キーワード</td><td>儀式・自己ケア</td><td>トレンド・体験</td></tr>\n            </tbody>\n          </table>\n        </div>\n      </div>\n    ",
    sources: [
      { label: "Shikō Beauty Collective「What Is J-Beauty? Understanding Japanese Skincare Philosophy」", url: "https://shikobeauty.com/pages/what-is-j-beauty-understanding-japanese-skincare-philosophy" },
      { label: "VEXX Skincare「J-Beauty 2026: How Japanese Skincare's Minimalist Rituals, Ferments and Hydration Are Reshaping Global Beauty」", url: "https://vexxskincare.com/blogs/skincare-tips-and-tricks/j-beauty-2026-how-japanese-skincares-minimalist-rituals-ferments-and-hydration-are-reshaping-global-beauty" }
    ]
  },
  {
    title: "寝不足の顔、ちゃんと科学的根拠があります",
    date: "2026-09-05",
    conclusion: "睡眠不足やストレスは、コルチゾールの増加や肌のバリア機能の低下を通じて、肌の老化サインを増やすことが分かっています。",
    body: "「寝不足の日は肌の調子が悪い気がする」というのは、単なる気のせいではありません。眠っている間、肌では成長ホルモンの分泌が増え、コラーゲンの生成や血流の改善など、修復と再生のプロセスが進んでいます。睡眠の質が低い人ほど、経表皮水分蒸散量(肌からの水分の蒸発量)が多く、バリア機能が乱れたあとの回復も遅く、紫外線を浴びたあとの赤みの回復も遅いことが報告されています。さらに睡眠不足の人ほど、色素沈着や小じわなど老化のサインが多く見られたというデータもあります。ストレスも見逃せない要因で、慢性的なストレスはコルチゾールというホルモンを増やし、皮脂分泌を増やしてニキビを悪化させたり、湿疹や乾癬の症状を悪化させたりすることが知られています。ストレスは傷の治りを遅くし、バリア機能そのものを弱めることも報告されています。食事面では、果物や野菜に含まれる抗酸化物質が活性酸素と戦い、オメガ3脂肪酸が炎症を抑える一方、加工食品や糖分の摂りすぎはニキビやくすみを悪化させる可能性があるとされています。スキンケア用品を変える前に、まず睡眠・ストレス・食事という土台を見直す価値は十分にありそうです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:睡眠・ストレス・食事が肌に与える主な影響</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">睡眠</span>\n            <span class=\"stat-label\">成長ホルモン↑・コラーゲン生成↑<br>睡眠不足で水分蒸散量↑、UV後の回復↓</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">ストレス</span>\n            <span class=\"stat-label\">コルチゾール↑で皮脂↑<br>ニキビ・湿疹・乾癬の悪化、治癒遅延</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">食事</span>\n            <span class=\"stat-label\">抗酸化物質・オメガ3で炎症抑制<br>加工食品・糖分の摂りすぎでニキビ悪化の可能性</span>\n          </div>\n        </div>\n      </div>\n    ",
    sources: [
      { label: "MDPI「The Sleep–Skin Axis: Clinical Insights and Therapeutic Approaches for Inflammatory Dermatologic Conditions」", url: "https://www.mdpi.com/2673-6179/5/3/13" },
      { label: "International Journal of Community Medicine and Public Health「Influence of lifestyle factors-sleep patterns and stress on skin health and ageing amongst the general population in India」", url: "https://www.ijcmph.com/index.php/ijcmph/article/view/12610" }
    ]
  },
  {
    title: "スキンケアからマイクロビーズが消える日:EUの新規制を分かりやすく解説",
    date: "2026-09-05",
    conclusion: "EUは2023年の規制でスキンケア中のマイクロプラスチックを段階的に禁止しており、製品カテゴリーごとに移行期限が定められています。",
    body: "「洗顔スクラブのつぶつぶ」や「ファンデーションのなめらかな質感」の裏側には、実はマイクロプラスチックが使われていることがあります。EUは2023年に採択した規則(Regulation (EU) 2023/2055)で、意図的に添加された合成ポリマー微粒子(直径5mm未満で、有機性・水に溶けず、分解されにくいもの)を段階的に規制することを決めました。対象になりやすい成分は、洗顔スクラブなどに使われるポリエチレンやポリプロピレンのマイクロビーズ、パウダーやファンデーションに使われるナイロン粒子、質感を作るアクリレート共重合体などです。移行期限は製品カテゴリーごとに異なり、シャワージェルなどの「洗い流すタイプ」は2027年10月17日まで、クリームや乳液などの「つけたままのタイプ」は2029年10月17日まで、メイクや口紅、ネイル製品は最も長く2035年10月17日までとされています。ただしメイク・口紅・ネイル製品については2031年10月17日以降、マイクロプラスチックを含む場合はその旨をラベルに表示することが義務付けられます。日本の消費者から見るとまだ先の話に感じるかもしれませんが、グローバルに展開するブランドの処方は今後こうした基準に合わせて静かに変わっていくはずです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:EUマイクロプラスチック規制の移行期限</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>製品カテゴリー</th><th>移行期限</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>洗い流すタイプ(スクラブ・シャワージェル等)</td><td>2027年10月17日</td></tr>\n              <tr><td>つけたままのタイプ(クリーム・乳液等)</td><td>2029年10月17日</td></tr>\n              <tr><td>メイク・口紅・ネイル製品</td><td>2035年10月17日(2031年10月17日以降は表示義務)</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:REACH24H「EU Microplastics Restriction: First Key Deadline on Oct 17, 2025」</p>\n      </div>\n    ",
    sources: [
      { label: "REACH24H「EU Microplastics Restriction: First Key Deadline on Oct 17, 2025」", url: "https://en.reach24h.com/news/insights/chemical/eu-microplastics-spm-restriction-deadline" },
      { label: "BeautyMatter「EU Microplastics Regulation: The Global Beauty Impact」", url: "https://beautymatter.com/articles/eu-microplastics-regulation-the-global-beauty-impact" }
    ]
  },
  {
    title: "世界の化粧品市場、実はどのくらいの規模?推計を並べてみると見えてくるもの",
    date: "2026-09-05",
    conclusion: "世界の化粧品市場は調査会社ごとに推計の幅があるものの、2025年時点でおおむね3000億〜4400億ドル規模とされ、今も年3〜7%前後で成長を続けています。",
    body: "「化粧品市場はどのくらい大きいのか」という質問に、実は一つの正解はありません。調査会社によって、2025年の世界市場規模の推計は3300億ドルから4400億ドルまで幅があります。この差は、どこまでを「化粧品」に含めるかという定義の違いによるものです。パーソナルケア用品まで広く含めるか、スキンケア・メイクなど狭い意味の化粧品に絞るかで、数字は大きく変わってきます。とはいえ共通しているのは「成長が続いている」という点。Statistaのデータでは2025年の世界市場は前年比で約3.5%成長したとされ、各社の予測でも2026年以降おおむね年4〜7%程度のペースで拡大が見込まれています。数字の大小に一喜一憂するより、「これだけ幅のある推計が出るほど、化粧品市場は定義が難しいくらい多様化・グローバル化している」という事実の方が、実は面白いポイントかもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:2025年 世界の化粧品市場規模(調査会社別推計)</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">Grand View<br><span class=\"bar-sub\">Research</span></span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:75%\"></span></span>\n            <span class=\"bar-value\">3301億ドル</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">Fortune Business<br><span class=\"bar-sub\">Insights</span></span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:81%\"></span></span>\n            <span class=\"bar-value\">3547億ドル</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">Expert Market<br><span class=\"bar-sub\">Research</span></span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:82%\"></span></span>\n            <span class=\"bar-value\">3612億ドル</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">Precedence<br><span class=\"bar-sub\">Research</span></span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:97%\"></span></span>\n            <span class=\"bar-value\">4247億ドル</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">Research and<br><span class=\"bar-sub\">Markets</span></span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">4391億ドル</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:各社公表資料をもとに作成。定義の違いにより推計に幅があります。</p>\n      </div>\n    ",
    sources: [
      { label: "Statista「Global growth of the cosmetics market 2025」", url: "https://www.statista.com/statistics/297070/growth-rate-of-the-global-cosmetics-market/" },
      { label: "Grand View Research「Cosmetics Market Size, Share, Growth | Industry Report」", url: "https://www.grandviewresearch.com/industry-analysis/cosmetics-market" }
    ]
  },
  {
    title: "朝のスキンケアが22分から14分に。「スキニマリズム」という新常識",
    date: "2026-09-05",
    conclusion: "「たくさん塗る」から「厳選して少なく塗る」へ、世界の消費者のスキンケア行動は明確にシフトしています。",
    body: "何年も「スキンケアは足すもの」という空気がありましたが、ここへ来て潮目が変わってきました。「スキニマリズム(skinimalism)」と呼ばれるこの流れは、肌を健やかに保つために本当に必要な、少数の効果的な製品だけを選ぶという考え方です。スキンサイクリングやスラギングなど、次々と現れたトレンドを試した結果、逆にバリア機能を乱してしまった人が増えたことへの反動とも言われています。Statistaの調査によると、朝のビューティールーティンにかける時間は2020年の平均22分から2025年には14分にまで短縮しました。典型的なスキニマリズムのルーティンは、朝は洗顔または水洗い・狙いを定めた美容液1本・日焼け止め入り保湿剤の3〜4アイテム、夜も4〜5アイテム程度に絞られます。実際、消費者の75%がスキンケア製品を3個以下しか買わなくなっているというデータもあり、これは業界の競争のあり方そのものを変えつつあります。製品を10個から4個に減らすと、月々の美容費は平均40〜60%削減できるという試算も。「増やす」ことに疲れた人にとって、今こそ持ち物を見直すいいタイミングなのかもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:朝のビューティールーティンにかける平均時間</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">2020年</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">22分</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">2025年</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:64%\"></span></span>\n            <span class=\"bar-value\">14分</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:Statista調査(2025年)、GCI Magazine「Less is More: How Skinimalism is Redefining Beauty Routines and Packaging」より引用</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:スキンケア購入行動の変化</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">75%</span>\n            <span class=\"stat-label\">スキンケア製品を3個以下しか購入しない消費者の割合</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">40〜60%</span>\n            <span class=\"stat-label\">製品を10個から4個に減らした場合の月間美容費の削減幅</span>\n          </div>\n        </div>\n      </div>\n    ",
    sources: [
      { label: "Global Cosmetic Industry (GCI Magazine)「Less is More: How Skinimalism is Redefining Beauty Routines and Packaging」", url: "https://www.gcimagazine.com/consumers-markets/news/22938448/less-is-more-how-skinimalism-is-redefining-beauty-routines-and-packaging" },
      { label: "IML Testing & Research「Skinimalism Trend 2026: Fewer Products, More Effective」", url: "https://www.imlresearch.com/en/skinimalism-trend-fewer-products-effective/" }
    ]
  },
  {
    title: "抜け毛と頭皮バリア:見落とされがちな「土台」のケア科学",
    date: "2026-09-05",
    conclusion: "健康な頭皮バリアを保つことが、フケや炎症だけでなく抜け毛の予防にもつながることが分かってきています。",
    body: "髪のケアというと、シャンプーやトリートメントなど「髪そのもの」に意識が向きがちですが、実はその土台である「頭皮バリア」こそが鍵を握っています。健康な頭皮バリアは、水分の蒸発・雑菌・酸化ストレスから頭皮を守る働きを持ち、これが乱れるとフケや炎症、さらには抜け毛にまでつながることが報告されています。ある臨床試験では、頭皮に特化した処方を12週間使ったところ経表皮水分蒸散量(TEWL)が61.5%減少し、24週間では69%まで改善したというデータもあり、頭皮バリアの回復力の高さがうかがえます。研究の最前線でも動きがあり、2025年2月にはバージニア大学の研究チームが、薄毛が進んだ頭皮にも残存する新しいタイプの幹細胞集団を発見したと発表しました。また男性型脱毛症(AGA)は頭皮の微生物バランスの乱れ(ディスバイオシス)と関連しているという報告もあり、「頭皮環境を整えること」自体が今後の脱毛ケアの重要なテーマになりつつあります。育毛剤選びの前に、まずは頭皮の乾燥や炎症をケアすることから始めてみる価値がありそうです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:頭皮特化処方によるTEWL(経表皮水分蒸散量)の改善</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">12週間後</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:61.5%\"></span></span>\n            <span class=\"bar-value\">-61.5%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">24週間後</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:69%\"></span></span>\n            <span class=\"bar-value\">-69%</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:MDhair「Damaged scalp barrier, dandruff and hair loss」</p>\n      </div>\n    ",
    sources: [
      { label: "MDhair「Damaged scalp barrier, dandruff and hair loss」", url: "https://www.mdhair.co/article/is-damaged-scalp-barrier-the-cause-for-dandruff-and-hair-loss" },
      { label: "PMC「Microbial dysbiosis and its diagnostic potential in androgenetic alopecia」", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12172500/" }
    ]
  },
  {
    title: "「クリーン」の意味が変わった。エビデンス重視になったサステナブル美容の今",
    date: "2026-09-05",
    conclusion: "クリーンビューティーは「無添加」を訴えるだけの時代から、科学的根拠に基づく検証データの開示を求められる時代へと変わりつつあります。",
    body: "「オーガニック」「無添加」といった言葉だけで支持を集められた時代は終わりつつあります。世界のクリーンビューティー市場は2025年時点で105億ドル規模とされ、2033年には353億ドルまで拡大すると予測されるほど成長を続けていますが、同時に消費者の目も厳しくなっています。ある調査では、半数以上の消費者が「クリーンビューティー」を謳う製品の主張の信憑性に疑問を持っていると回答しました。この空気を受けて、業界の重心は「生分解性」「再生可能な原料比率」「ライフサイクルデータ」といった、検証可能な科学的根拠を示す方向へと移りつつあります。2025年には美容ブランドの約8割が、持続可能なパッケージや原料調達、倫理的なサプライチェーンに力を入れると見込まれており、安全性データを公開したり、第三者機関による試験結果を開示したり、信頼できる認証を取得したりする動きが広がっています。「クリーン」という言葉を鵜呑みにするのではなく、その裏にどんなデータや検証があるかを見る視点が、これからの製品選びには欠かせません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:世界のクリーンビューティー市場規模の推移(予測)</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">2025年</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:30%\"></span></span>\n            <span class=\"bar-value\">105億ドル</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">2033年(予測)</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">353億ドル</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:Grand View Research「Clean Beauty Market Size, Share & Trends Report」(CAGR 16.8%の予測に基づく)</p>\n      </div>\n    ",
    sources: [
      { label: "Grand View Research「Clean Beauty Market Size, Share & Trends Report, 2026-2033」", url: "https://www.grandviewresearch.com/industry-analysis/clean-beauty-market-report" },
      { label: "Personal Care Insights「Clean Beauty trades ‘free-from’ labels for science-led standards」", url: "https://www.personalcareinsights.com/news/clean-beauty-science-led-standards.html" }
    ]
  },
  {
    title: "赤外線は肌の老化を早める?それとも守る?「量」で結論が変わる最新知見",
    date: "2026-09-05",
    conclusion: "近赤外線が肌の老化を進めるか抑えるかは、照射量の違いによって結論が大きく変わる可能性が指摘されています。",
    body: "紫外線対策はすっかり定着しましたが、実は太陽光が肌に届けるエネルギーの内訳を見ると、紫外線はわずか7%ほどで、可視光線が39%、そして赤外線が54%と最も大きな割合を占めています。中でも近赤外線(波長760〜1400nm)は紫外線と違って肌の表面にとどまらず、真皮や皮下組織まで届くため、老化への影響をめぐって専門家の間でも意見が分かれてきました。「シワやたるみの改善」「傷の治りを早める」「紫外線で傷んだDNAの修復を助ける」といった肌に優しい報告がある一方で、「コラーゲンを壊す酵素(MMP-1)を増やす」「肌の抗酸化力を下げる」という真逆の報告も存在します。興味深いのは、老化を促進すると結論づけた研究の多くが、実際の真夏の屋外(平均20mW/cm²、ピークでも40mW/cm²程度)よりおよそ10倍も強い光を実験で当てていたという点。赤外線そのものの善悪というより、どれだけの量を浴びたかという条件の違いが、正反対の結論を生んでいた可能性が高いのです。紫外線だけでなく、赤外線についても「浴びすぎない」くらいの意識を持っておくのがちょうど良さそうです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:太陽光が肌に届けるエネルギーの内訳</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">紫外線</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:13%\"></span></span>\n            <span class=\"bar-value\">約7%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">可視光線</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:72%\"></span></span>\n            <span class=\"bar-value\">約39%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">赤外線</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">約54%</span>\n          </div>\n        </div>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:近赤外線の強さ、実際と実験条件の差</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">20〜40mW/cm²</span>\n            <span class=\"stat-label\">真夏の屋外での近赤外線の強さ(平均〜ピーク)</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">約10倍</span>\n            <span class=\"stat-label\">「老化を促進する」とした研究の多くで使われた照射量の目安</span>\n          </div>\n        </div>\n      </div>\n    ",
    sources: [
      { label: "『美容の科学』(日本コスメティック協会)" },
      { label: "Monthly Book Derma. No.262「再考!美容皮膚診療－自然な若返りを望む患者への治療のコツ－」(森脇真一 編集企画)" }
    ]
  },
  {
    title: "お風呂上がりの保湿、何分以内が勝負?「モイスチャライズウィンドウ」の科学",
    date: "2026-09-05",
    conclusion: "入浴後に肌がもっとも保湿剤を受け入れやすいのは、数分程度のごく短い時間帯だけかもしれません。",
    body: "「お風呂上がりは保湿」とはよく聞きますが、実は効果的なタイミングはかなりシビアかもしれません。入浴中は角層がお湯を吸ってふっくらしますが、同時に経表皮水分蒸散量(TEWL、肌表面から水分が逃げていく量)も上がっており、せっかく含んだ水分はどんどん蒸発していきます。この、角層がまだ水分を多く含んでいる入浴直後のごく短い時間帯は「モイスチャライズウィンドウ」と呼ばれ、この間に保湿剤を重ねることでバリア機能の回復効果を引き出しやすいと報告されています。目安として10分ほどで効果が薄れ始め、15分以上経つと角層の水分量は入浴前とほぼ変わらないところまで戻ってしまうとも言われています。お湯の温度にも注意が必要で、42℃前後になると「かゆみセンサー」が働きやすくなるとされ、熱すぎるお湯は必要な皮脂まで洗い流してバリア機能を弱めます。目安は38〜40℃程度のぬるめのお湯で5〜10分。長湯すると角質がふやけてかえってバリアが乱れる「浸軟現象」を招くこともあるので、「ぬるめ・短め・出たらすぐ保湿」を意識してみてください。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:入浴後の経過時間と肌の状態(モイスチャライズウィンドウ)</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">0〜数分</span>\n            <span class=\"stat-label\">角層の水分量が一時的に増加。保湿剤が浸透しやすい「モイスチャライズウィンドウ」</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">10分前後</span>\n            <span class=\"stat-label\">TEWL(経表皮水分蒸散量)の上昇により水分が蒸発し、保湿効果が薄れ始める目安</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">15分以上</span>\n            <span class=\"stat-label\">角層の水分量が入浴前とほぼ同じ水準まで低下しやすい</span>\n          </div>\n        </div>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:お湯の温度と肌への影響</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>お湯の温度・時間</th><th>肌への影響</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>38〜40℃・5〜10分</td><td>推奨される目安。皮脂を守りながら温まれる</td></tr>\n              <tr><td>42℃前後</td><td>かゆみを感じるセンサーが働きやすくなるとされる</td></tr>\n              <tr><td>15分以上の長湯</td><td>角質がふやけてバリア機能が乱れる「浸軟現象」のリスク</td></tr>\n            </tbody>\n          </table>\n        </div>\n      </div>\n    ",
    sources: [
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子・西本周平)" },
      { label: "『美容のヒフ科学』(安田利顕)" }
    ]
  },
  {
    title: "目の下の「くま」、実は3種類。原因が違えばケアも変わります",
    date: "2026-09-06",
    conclusion: "目の下のくまは茶色・青・黒の3タイプに分かれ、それぞれ原因もケアの方向性も異なります。",
    body: "「なんだか疲れて見える」代表格の目の下のくま、実は色によって原因がまったく違う3タイプに分かれることをご存じでしょうか。まず「茶色いくま」はメラニンの沈着が正体で、目をこする摩擦やアイメイクの刺激が引き金になりやすいタイプ。ケアの基本は刺激を取り除くことと、ビタミンC誘導体などによる美白ケアです。次に「青みがかったくま」は、皮膚が薄い目の下で血流がうっ滞したり、下にある眼輪筋が透けて見えたりすることで生じ、比較的若い世代に多いとされています。睡眠不足で目立ちやすくなる一方、温めて血行を促すセルフケアで和らぐこともあります。そして「黒っぽいくま」は、加齢による小ジワやたるみが作る「影」が正体。加齢とともに目のまわりの骨がやせて眼窩が広がり、下まぶたのふくらみ(いわゆる目袋)が目立ちやすくなることも、影を濃くする一因と考えられています。データを見ると、青いくまは若い世代に多く、メラニン由来の茶色いくまは高齢層に多い傾向があるとも報告されており、年齢を重ねるほど「原因が変わっていく」パーツでもあるようです。3タイプはしばしば混在するため、コンシーラー選びも「隠したい色」に合わせて考えると失敗が減るかもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:目の下の「くま」3タイプの原因とケア</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>タイプ</th><th>主な原因</th><th>基本のケア</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>茶色いくま</td><td>メラニン沈着(摩擦・アイメイクの刺激)</td><td>刺激を避ける+美白ケア</td></tr>\n              <tr><td>青いくま</td><td>血流のうっ滞・眼輪筋の透け見え</td><td>睡眠改善・温めで血行促進</td></tr>\n              <tr><td>黒いくま</td><td>小ジワ・たるみによる陰影(骨の変化も関与)</td><td>ハリを補うケア・施術</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『美容皮膚Q&A』(川田暁 編著)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:くまの色と年代の傾向</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">青いくま</span>\n            <span class=\"stat-label\">比較的若い世代に多い傾向</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">茶色いくま</span>\n            <span class=\"stat-label\">メラニン由来で高齢層に多い傾向</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『美容の科学』(日本コスメティック協会)</p>\n      </div>\n    ",
    sources: [
      { label: "『美容皮膚Q&A』(川田暁 編著)" },
      { label: "『美容の科学』(日本コスメティック協会)" }
    ]
  },
  {
    title: "その頬の赤み、日焼けじゃないかも。「酒さ」を悪化させる意外な引き金たち",
    date: "2026-09-07",
    conclusion: "顔の赤み・ほてりが続く「酒さ」は4つの病型に分かれ、悪化因子の多くは気温やストレスなど日常生活に潜んでいます。",
    body: "「なんだか顔が赤い」「すぐほてる」が続くとき、実は単なる肌の弱さではなく「酒さ(しゅさ)」という慢性の炎症性疾患が隠れていることがあります。酒さは症状によって4つのタイプに分かれ、頬や鼻がじんわり赤くなる「紅斑毛細血管拡張型」、ニキビに似た丘疹や膿疱が出る「丘疹膿疱型」、鼻まわりが腫れぼったくなる「鼻瘤」、目の充血や乾燥を伴う「眼型」があります。共通点は皮膚のバリア機能が低下し、経表皮水分蒸散量(いわゆる肌からの水分の蒸発しやすさ)が健常な肌より高くなっていること。つまり「刺激を受けやすい状態」がベースにあるわけです。悪化因子として報告の割合が高いのは日光曝露や心理的ストレス、気温の高さ、風、激しい運動、アルコール、熱いお風呂など。特別な成分よりも、まず日常の中の刺激を避けることが土台になります。スキンケアは低刺激性の洗浄剤・保湿剤を選び、洗顔後は肌が湿ったまま重ねづけせず、水分を優しく拭き取ってから少し置いて保湿するのがポイント。紫外線対策も欠かせませんが、こすれやすい摩擦や刺激の強い成分は避けたいところです。思い当たる方は、自己判断でケアを重ねる前に皮膚科での相談も選択肢に入れておくと安心です。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:酒さの4つの病型</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>病型</th><th>主な特徴</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>紅斑毛細血管拡張型</td><td>顔面中心の赤み・ほてり(いわゆる「赤ら顔」)</td></tr>\n              <tr><td>丘疹膿疱型</td><td>ニキビに似た丘疹・膿疱(面皰は伴わない)</td></tr>\n              <tr><td>鼻瘤</td><td>鼻を中心とした腫れぼったさ</td></tr>\n              <tr><td>眼型</td><td>まぶた・眼球結膜の充血や炎症</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『美容皮膚医学BEAUTY 第41号』特集:スキンケア</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:酒さを悪化させる要因(報告された割合)</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">日光曝露</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">81%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">心理ストレス</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:98%\"></span></span>\n            <span class=\"bar-value\">79%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">高気温</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:93%\"></span></span>\n            <span class=\"bar-value\">75%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">風</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:70%\"></span></span>\n            <span class=\"bar-value\">57%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">激しい運動</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:69%\"></span></span>\n            <span class=\"bar-value\">56%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">アルコール</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:64%\"></span></span>\n            <span class=\"bar-value\">52%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">熱いお風呂</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:63%\"></span></span>\n            <span class=\"bar-value\">51%</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『美容皮膚医学BEAUTY 第41号』特集:スキンケア</p>\n      </div>\n    ",
    sources: [
      { label: "『美容皮膚医学BEAUTY 第41号』特集:スキンケア" },
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子)" }
    ]
  },
  {
    title: "保湿剤、実は塗る量が全然足りていないかもしれません。「FTU」という目安",
    date: "2026-09-08",
    conclusion: "保湿剤や外用薬は薄くのばすよりも、FTU(フィンガーチップユニット)という目安でたっぷりのせる方が、本来の効果を発揮しやすいとされています。",
    body: "「化粧水はたっぷり、でも乳液やクリームは少なめに」というイメージ、ありませんか?実は保湿剤や外用薬に関しては、多くの人が推奨されている量よりかなり少なく塗ってしまっていることが指摘されています。そこで目安として使われるのが「FTU(フィンガーチップユニット)」という考え方です。1FTUは、口径5mmのチューブから人差し指の先端から第一関節までの長さ分押し出した量で、だいたい0.5g。この量で大人の手のひら2枚分、つまり体表面積の約2%をカバーできるとされています。単純計算すると、5gのチューブ1本で手のひら20枚分、体表面積の20%相当を塗れる計算になります。この「体表面積に対する割合」という考え方は、アトピー性皮膚炎の重症度判定(炎症を伴う皮疹が体表面積の10%未満なら中等症、など)にも使われているくらい、皮膚科では馴染み深いものさしです。「ほんの少量を広範囲にすり込む」という塗り方は効果が薄まりやすく、「たっぷり、やさしくのせる」感覚の方が理にかなっているようです。次に保湿剤を手に取るときは、指の第一関節を思い出してみてください。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:FTU(フィンガーチップユニット)の目安</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">1FTU ≒ 0.5g</span>\n            <span class=\"stat-label\">口径5mmチューブから人差し指の先端〜第一関節分</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">手のひら2枚分</span>\n            <span class=\"stat-label\">1FTUでカバーできる範囲(体表面積の約2%)</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">体表面積の20%</span>\n            <span class=\"stat-label\">5gチューブ1本(手のひら20枚分)でカバーできる範囲</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『やさしく伝えるスキンケア実践ガイド』(野村有子)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:アトピー性皮膚炎の重症度と皮疹の体表面積</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>重症度</th><th>炎症を伴う皮疹の体表面積</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>中等症</td><td class=\"num\">10%未満</td></tr>\n              <tr><td>中重症</td><td class=\"num\">10〜30%未満</td></tr>\n              <tr><td>最重症</td><td class=\"num\">30%以上</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『美容の科学』(日本コスメティック協会)(日本皮膚科学会ガイドライン2016年版に基づく)</p>\n      </div>\n    ",
    sources: [
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子)" },
      { label: "『美容の科学』(日本コスメティック協会)" }
    ]
  },
  {
    title: "そのシミ、原因は1つじゃない。見分けにくい4タイプとケアの落とし穴",
    date: "2026-09-09",
    conclusion: "シミは原因別に大きく4タイプに分かれ、特に肝斑は誤ったレーザー治療でかえって悪化することもあるため、見極めが何より大切です。",
    body: "「シミ」とひとくくりに呼ばれがちですが、実は原因によって大きく4タイプに分かれることをご存じでしょうか。代表格は「日光黒子(老人性色素斑)」。長年の紫外線の蓄積が原因で40代以降に増え始め、60代ではほとんどの人にみられるとされる、いわば加齢のサインです。次に「雀卵斑(そばかす)」は遺伝の影響が強く、色白の人の鼻や頬に幼少期から現れ、夏に濃くなるのが特徴。そして見分けが難しいのが「肝斑」で、30〜40代女性の頬に左右対称に生じる淡い褐色斑です。女性ホルモンの影響や洗顔時の摩擦が関わっているとされ、妊娠中や経口避妊薬の使用で濃くなることもあるようです。厄介なのは、肝斑は一般的なレーザー治療でかえって悪化することがあると報告されている点。最後は「炎症後色素沈着」で、ニキビや虫刺され、摩擦などの炎症がきっかけで残る色素沈着です。同じ「シミ」でも原因が違えば対処の方向性はまったく変わるため、気になる場合は自己判断でケアを進める前に、専門家に見分けてもらうのが遠回りに見えて一番の近道かもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:シミの4タイプと見分け方の目安</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>タイプ</th><th>主な特徴</th><th>主な原因</th><th>ケアの注意点</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>日光黒子</td><td>40代以降に増加。境界明瞭な褐色斑</td><td>長年の紫外線蓄積</td><td>レーザーが有効なことが多い</td></tr>\n              <tr><td>雀卵斑(そばかす)</td><td>色白の人の鼻・頬に幼少期から</td><td>遺伝的要因</td><td>夏場の紫外線対策が重要</td></tr>\n              <tr><td>肝斑</td><td>30〜40代女性の頬に左右対称</td><td>女性ホルモン・摩擦</td><td>レーザーで悪化することも</td></tr>\n              <tr><td>炎症後色素沈着</td><td>ニキビ跡など炎症の後に残る</td><td>摩擦・炎症の繰り返し</td><td>刺激を避ければ自然改善しやすい</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『美容皮膚Q&A』(川田暁 編著)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:見誤りやすいポイント</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">60代以上</span>\n            <span class=\"stat-label\">ほぼ全員に日光黒子がみられるとされる</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">肝斑</span>\n            <span class=\"stat-label\">レーザー治療は禁忌とされることが多い</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『美容のヒフ科学』(安田利顕)</p>\n      </div>\n    ",
    sources: [
      { label: "『美容皮膚Q&A』(川田暁 編著)" },
      { label: "『美容のヒフ科学』(安田利顕)" }
    ]
  },
  {
    title: "自宅ピーリングと医療ピーリング、境界線を分ける「3.6%」という数字",
    date: "2026-09-10",
    conclusion: "ホームピーリングと医療機関のケミカルピーリングは同じ「酸」を使っていても、剥離する深さや使える濃度が法律で明確に線引きされています。",
    body: "「おうちでピーリング」をうたうスキンケア用品、最近よく見かけますよね。実はこれ、医療機関で行う本格的なケミカルピーリングとは似て非なるものです。ケミカルピーリングは酸で肌表面をごく薄く剥がして生まれ変わりを促す治療で、届く深さによって段階が分かれますが、瘢痕リスクを避けるため日本では最も浅い「角層」までの範囲が主流とされています。ホームピーリングはさらにその中でも低濃度・低刺激なものに限られ、代表的な成分はグリコール酸などのAHA(アルファヒドロキシ酸)と、サリチル酸に代表されるBHA(ベータヒドロキシ酸)。角質細胞同士をつなぐ「デスモソーム」という接着構造をゆるめて、古い角質を剥がれやすくする仕組みです。ここで面白いのが濃度の話。日本では2016年の薬機法改正で、グリコール酸は遊離酸濃度が3.6%を超えると「劇物」に指定されるようになり、市販品の濃度には実質的な上限があります。臨床試験では、顔の片側に低濃度グリコール酸、反対側にプラセボを塗り、両側にハイドロキノンを重ねて比較したところ、グリコール酸を使った側の方が医師・患者どちらの評価でも改善率が高く、メラニン量も有意に減少したと報告されています。ただし赤みや乾燥、ヒリつきといった刺激も一定数見られており、使用中は紫外線対策と保湿を徹底することが欠かせません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:市販品と医療用を分ける法律の数字</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">3.6%</span>\n            <span class=\"stat-label\">日本でグリコール酸(遊離酸)が「劇物」指定となる濃度の境界(2016年薬機法改正)</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">4段階</span>\n            <span class=\"stat-label\">ケミカルピーリングは届く深さで分類。東洋人は瘢痕リスクを避け最も浅い「角層」中心</span>\n          </div>\n        </div>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:ホームピーリングと医療ケミカルピーリングの違い</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th></th><th>ホームピーリング</th><th>医療ケミカルピーリング</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>剥離の深さ</td><td>角層のみ(浅い)</td><td>医師管理下でより段階的に調整</td></tr>\n              <tr><td>主な成分</td><td>低濃度AHA(グリコール酸等)・BHA</td><td>サリチル酸マクロゴール・グリコール酸等</td></tr>\n              <tr><td>頻度・場所</td><td>自宅で日常的に</td><td>月1回程度、医療機関に通院</td></tr>\n              <tr><td>期待される効果</td><td>ニキビ・くすみ・小ジワの穏やかな改善</td><td>ニキビ・赤ら顔・シミ・小ジワ・くすみ</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『美容皮膚Q&A』(川田暁)、『MB Derma No.262 再考!美容皮膚診療』</p>\n      </div>\n    ",
    sources: [
      { label: "『美容皮膚Q&A』(川田暁 編著)" },
      { label: "『MB Derma No.262 再考!美容皮膚診療』" }
    ]
  },
  {
    title: "顔のたるみ、皮膚だけのせいじゃなかった。骨・脂肪・靱帯も一緒に老化するという話",
    date: "2026-09-11",
    conclusion: "顔のたるみは皮膚の弾力低下だけでなく、骨の萎縮・脂肪の下垂・支持靱帯まわりのゆるみが同時に起こることで生まれる、立体的な老化現象だと考えられています。",
    body: "「たるみ=皮膚がゆるむこと」というイメージ、実は半分しか合っていません。顔は皮膚・皮下脂肪・表情筋・深部脂肪・骨膜という5層構造でできていて、加齢はこの全部で同時に進むと考えられています。まず骨。目のまわりや上あご、あご先のあたりは加齢とともに少しずつ骨が吸収されて痩せていき、眼窩(目の穴)が広がることで下まぶたのふくらみが目立ちやすくなるといわれています。次に脂肪。顔の脂肪は一枚の層ではなく「脂肪区画」という小部屋に分かれていて、深い場所の脂肪は加齢で体積そのものが減るのに対し、頬の外側やあごまわりなど浅い場所の脂肪はよく動く性質があり、重力に負けて下に垂れ下がってくるとされています。垂れた分だけ下のほうにボリュームが増えたように見えるのも、この脂肪の移動が一因なのだとか。骨や脂肪の位置が変われば、それらをつなぎとめる「支持靱帯」自体は比較的丈夫なままでも、周りとの相対的な位置関係がずれてしまい、目の下のくぼみや頬・あごのたるみとして表に出てくる、という仕組みです。スキンケアで皮膚の弾力を保つことはもちろん大切ですが、たるみの正体は皮膚一枚の問題ではなく、顔全体の「土台」が少しずつ変化していくことにある、と捉えると見え方が変わってくるかもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:顔の老化は3つの層で同時に進む</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">骨</span>\n            <span class=\"stat-label\">眼窩まわり・上顎・あご先で骨吸収が進み、輪郭が痩せていく</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">脂肪</span>\n            <span class=\"stat-label\">深い脂肪は体積が減り、浅い脂肪は重力で下垂・移動する</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">支持靱帯</span>\n            <span class=\"stat-label\">靱帯自体は保たれても、周囲の骨・脂肪とのズレでゆるんで見える</span>\n          </div>\n        </div>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:顔の5層構造とそれぞれの加齢変化</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>層</th><th>主な加齢変化</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>皮膚(表皮・真皮)</td><td>ターンオーバー低下、コラーゲン・弾力線維の減少</td></tr>\n              <tr><td>皮下脂肪(浅層)</td><td>可動性が高く、重力で下垂・移動しやすい</td></tr>\n              <tr><td>表情筋(SMAS)</td><td>収縮の繰り返しでシワが徐々に固定化</td></tr>\n              <tr><td>深部脂肪・結合組織</td><td>体積が減少し、ボリューム不足を招く</td></tr>\n              <tr><td>骨膜・骨</td><td>眼窩・上顎・あご先などで骨吸収が進行</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『あたらしい美容皮膚科学』(日本美容皮膚科学会)、『美容のヒフ科学』(安田利顕)</p>\n      </div>\n    ",
    sources: [
      { label: "『あたらしい美容皮膚科学』(日本美容皮膚科学会)" },
      { label: "『美容のヒフ科学』(安田利顕)" }
    ]
  },
  {
    title: "手洗いのしすぎで手荒れが悪化?正しい洗い方と保湿剤の選び方",
    date: "2026-09-12",
    conclusion: "手荒れは「洗いすぎ・拭かない・保湿しない」という日常の積み重ねで悪化しやすく、洗い方と保湿剤の選び方を見直すだけでも変わってくると考えられています。",
    body: "手指消毒や手洗いの習慣が定着してから、手荒れに悩む人が増えたと言われています。実は手荒れを進行させる主な原因は、殺菌力の強い石けんそのものよりも「洗い方」や「洗ったあとの過ごし方」にあることが多いようです。例えばゴシゴシ洗う、熱いお湯を使う、洗ったあと自然乾燥させる(気化熱で逆に乾燥が進む)、ハンドドライヤーで乾かす、といった一つひとつは些細な習慣が、皮膚の油分とバリア機能をじわじわ奪っていきます。おすすめの手順は、ぬるま湯でよく泡立てた石けんを使ってやさしく洗い、指の間や爪まわりも丁寧にすすぎ、清潔なタオルで押さえるように水分を拭き取り、すぐにハンドクリームで保湿するという流れです。石けんも、殺菌力のある弱アルカリ性(帰宅時や汚れが気になるとき向け)と、肌のpHに近く低刺激な弱酸性(食事前など日常のこまめな手洗い向け)を使い分けると、必要以上に皮脂を奪わずに済むといわれています。保湿剤も症状によって向き不向きがあり、軽い乾燥にはさらっとしたクリームやローション、ひどい乾燥にはベタつきが強くても保湿効果の高い軟膏タイプが向いています。さらに冬は空気の乾燥・冷水での洗浄・暖房による血行不良が重なって手荒れが増えやすい季節。室内の湿度を保ち、外出時は手袋で乾燥した外気から手を守るといった対策も合わせると、より効果的かもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:症状別に見る手の保湿剤タイプの使い分け</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>剤形</th><th>特徴</th><th>向いている症状</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>ローション</td><td>さらっとしていて日中も使いやすいが保湿力は控えめ</td><td>軽度の乾燥</td></tr>\n              <tr><td>クリーム</td><td>ベタつきと保湿力のバランスが良い定番タイプ</td><td>普段使い・予防</td></tr>\n              <tr><td>軟膏</td><td>ベタつくが油分の膜で水分をしっかり閉じ込める</td><td>ひどい乾燥・ひび割れ</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『やさしく伝えるスキンケア実践ガイド』(野村有子)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:冬に手荒れが増える3つの理由</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">1</span>\n            <span class=\"stat-label\">空気の乾燥と暖房で、皮膚の水分が奪われやすくなる</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">2</span>\n            <span class=\"stat-label\">冷たい水道水での洗い物が、手先の血行を悪くする</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">3</span>\n            <span class=\"stat-label\">熱いお湯での手洗いが、必要な皮脂まで洗い流してしまう</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『やさしく伝えるスキンケア実践ガイド』(野村有子)</p>\n      </div>\n    ",
    sources: [
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子)" },
      { label: "『美容のヒフ科学』(安田利顕)" }
    ]
  },
  {
    title: "そのニキビ、潰していませんか?我慢できないときの「正解」",
    date: "2026-09-13",
    conclusion: "ニキビを指で潰すのは跡が残るリスクが高く、塗り薬の塗り方を工夫しながら気長に治療を続けるほうが結果的に近道です。",
    body: "鏡の前でニキビを見つけると、つい指でつぶしたくなりますよね。でも自己判断でつぶす行為は、組織そのものを傷つけてしまい、凸凹の痕や赤み・色素沈着として長く残ってしまうリスクが高いといわれています。ニキビ治療の主役は、毛穴の詰まりを改善するアダパレンと、殺菌・角質剥離作用を持つ過酸化ベンゾイル。ただしこの2つは効果が高い分、使い始めの1〜2週間は赤みやヒリつきが出やすいのが悩みどころです。そこで臨床の現場で紹介されているのが2つの塗り方の工夫。過酸化ベンゾイルは気になる1カ所だけに少量をちょんと乗せてから徐々に範囲を広げる「チョンのせ法」、アダパレンは1カ所を中心に薄く塗り広げていく「塗り広げ法」が、肌への負担を抑えながら慣らしていくコツだそうです。根気強く続けた場合、炎症のある赤ニキビや黄ニキビは治療開始から1カ月でおよそ7割、3カ月でおよそ9割減ったというデータも報告されています。どうしても気になる場合は、自己流でつぶす前に皮膚科で面皰圧出を相談するのが安全な選択肢です。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:治療を続けると炎症性皮疹はどう減るか(目安)</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">治療前</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">100%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">1ヶ月後</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:30%\"></span></span>\n            <span class=\"bar-value\">約30%に減少</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">3ヶ月後</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:10%\"></span></span>\n            <span class=\"bar-value\">約10%に減少</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『やさしく伝えるスキンケア実践ガイド』(野村有子)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:刺激が出やすい外用薬、塗り方の工夫</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">チョンのせ法</span>\n            <span class=\"stat-label\">過酸化ベンゾイル向き。1カ所に少量を置き、慣れたら範囲を広げる</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">塗り広げ法</span>\n            <span class=\"stat-label\">アダパレン向き。1カ所を中心に薄く面積を広げていく</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『やさしく伝えるスキンケア実践ガイド』(野村有子)</p>\n      </div>\n    ",
    sources: [
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子)" },
      { label: "『美容皮膚Q&A』(川田暁)" }
    ]
  },
  {
    title: "肌老化の8割は紫外線のせい?「光老化」は曇りの日も冬も室内でも進みます",
    date: "2026-09-14",
    conclusion: "肌老化の多くは加齢そのものより紫外線の積み重ねによる「光老化」が占めるとされ、天候や季節を問わない対策が近道と考えられています。",
    body: "「日焼け対策は夏の晴れた日だけでいい」——そう思っていませんか。実は肌の老化は、加齢によって自然に起こる部分よりも、紫外線を浴び続けたことによる「光老化」の影響のほうがずっと大きく、肌老化全体のおよそ8割を占めるという報告もあるそうです。厄介なのは、紫外線が真夏の直射日光だけの話ではないこと。曇りの日でも紫外線の8割以上は雲を通り抜けて地上に届きますし、冬でも量が減るだけで日焼けはします。雪山では雪面の反射で浴びる紫外線量が約2倍になり、標高が1000m上がるごとに紫外線量はおよそ1割増えるとも言われています。さらに油断しがちなのが室内。窓ガラスは紫外線の一部(UV-A)を通してしまうため、部屋にいても肌の深部にダメージが届き、シワやたるみにつながる可能性があります。日焼け止めも「塗ればOK」ではなく、多くの人は顔なら液状タイプで1円玉1個分を2度塗りするという目安の半分以下しか使えていないとも指摘されています。天気や季節、屋内外を問わず、紫外線対策は一年を通じての習慣にしておきたいところです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:肌老化に占める光老化の割合(目安)</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">光老化(紫外線の影響)</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:80%\"></span></span>\n            <span class=\"bar-value\">約80%</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">自然老化(加齢の影響)</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:20%\"></span></span>\n            <span class=\"bar-value\">約20%</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『コスメの教科書』(日本化粧品検定協会)(香粧会誌 41(3), 2017の報告に基づく)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:油断しがちな紫外線、実はこんなに届いている</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">80%以上</span>\n            <span class=\"stat-label\">曇りの日でも雲を通過して届く紫外線の割合</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">約2倍</span>\n            <span class=\"stat-label\">雪山で雪面反射により浴びる紫外線量の増加目安</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">+約10%</span>\n            <span class=\"stat-label\">標高が1000m上がるごとに増える紫外線量の目安</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『コスメの教科書』(日本化粧品検定協会)</p>\n      </div>\n    ",
    sources: [
      { label: "『コスメの教科書』(日本化粧品検定協会)" },
      { label: "『あたらしい美容皮膚科学』(日本美容皮膚科学会)" }
    ]
  },
  {
    title: "自分の血液で肌を若返らせる?「PRP療法」の仕組みと、見落とせない法律の話",
    date: "2026-09-15",
    conclusion: "PRP療法は自分の血液由来のため注目されている美容医療ですが、日本では法律上の届出施設かどうかを確認することが安全に受けるための大事な条件とされています。",
    body: "「自分の血液で肌を若返らせる」と聞くとちょっと不思議に感じますが、これがPRP(多血小板血漿)療法の考え方です。やり方はシンプルで、採血した血液を遠心分離機にかけて血小板だけを濃縮し、それを気になる部分に注入します。血小板には出血を止める役割だけでなく、活性化するとPDGFやTGF-βといった細胞の増殖因子を放出し、組織の修復を後押しする働きがあるとされ、この仕組みを利用しているわけです。実際にシワへ注射した研究では、生理食塩水を注射した側に比べてPRPを注射した側でコラーゲンの密度がおよそ89%多く増えたという報告もあるそうです。ただし専門書でも「効果は不安定な面がある」と指摘されており、過度な期待は禁物。さらに大事なのが法律面で、日本ではPRP療法は「再生医療等安全性確保法」の対象になっており、クリニック側は細胞培養加工施設としての届出や厚生労働省への手続きが必要とされています。「自分の血だから安全」というイメージだけで選ばず、届出をきちんと済ませた施設かどうかを確認する視点も持っておきたいところです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:シワへの注射でコラーゲン密度はどう変わったか(研究報告の一例)</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">生理食塩水側</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:53%\"></span></span>\n            <span class=\"bar-value\">増加量の目安:100</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">PRP側</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">増加量の目安:189(約89%多い)</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『MB Derma No.262 再考!美容皮膚診療』の報告に基づく目安</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:PRP療法、知っておきたいポイント</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">2014→2015年</span>\n            <span class=\"stat-label\">「再生医療等安全性確保法」が成立・施行された年</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">要届出</span>\n            <span class=\"stat-label\">実施には細胞培養加工施設としての届出などの手続きが必要</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">効果は不安定</span>\n            <span class=\"stat-label\">専門書でも安定した効果とは言い切れないと指摘されている</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">出典:『MB Derma No.262 再考!美容皮膚診療』『美容皮膚Q&A』(川田暁)</p>\n      </div>\n    ",
    sources: [
      { label: "『MB Derma No.262 再考!美容皮膚診療』" },
      { label: "『美容皮膚Q&A』(川田暁)" }
    ]
  },
  {
    title: "「すぐ治らない」は普通です。ニキビ治療の効果が出るまでの時間の目安",
    date: "2026-09-16",
    conclusion: "ニキビ治療は始めてすぐに結果が出るものではなく、炎症を抑えるまでには1〜3カ月ほどの継続が目安とされています。",
    body: "「ニキビ用の薬を使っているのになかなか治らない」と感じて、自己判断でやめてしまう人は少なくありません。実はニキビ(医学的には尋常性ざ瘡)は、治療を始めてすぐに消えるものではなく、改善には一定の時間がかかることが分かっています。思春期以降にホルモンの影響で皮脂の分泌が増えると毛穴の出口がふさがれて「面皰(コメド)」ができ、そこに肌の常在菌であるアクネ菌が増殖して炎症を起こすことで、赤く腫れたニキビへと進行していきます。悪化すると膿を持ったニキビになり、跡(瘢痕)が残ってしまうこともあるため、軽いうちからのケアが望ましいとされています。\r\n\r\n治療は、毛穴の詰まりを改善する外用薬や殺菌作用のある外用薬を中心に、必要に応じて内服薬や皮膚科での面皰除去を組み合わせて行われます。皮膚科診療のガイドラインでは、炎症の強い最初の3カ月ほどを「急性期」、その後を「維持期」と位置づけ、時期によってケアの力点を変えることが推奨されています。目安として、こうした治療を続けると赤く炎症を起こしたニキビは1カ月ほどで約7割、3カ月ほどで約9割減少するというデータもあり、効果が見えにくい最初の数週間を乗り越えられるかどうかが、治療を続けられるかの分かれ目になりそうです。\r\n\r\n自己判断で潰したり、ニキビ用ではない油分の多いクリームを重ねたりすると、かえって悪化や色素沈着を招くこともあります。焦らず、選んだケアを一定期間続けてみる姿勢が、回復への近道といえそうです。",
    visual: "<div class=\"viz\">\r\n        <p class=\"viz-title\">図:治療継続による炎症性ニキビの減少目安</p>\r\n        <div class=\"viz-bars\">\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">治療前</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\r\n            <span class=\"bar-value\">100%</span>\r\n          </div>\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">1カ月後</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:30%\"></span></span>\r\n            <span class=\"bar-value\">約3割まで減少</span>\r\n          </div>\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">3カ月後</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:10%\"></span></span>\r\n            <span class=\"bar-value\">約1割まで減少</span>\r\n          </div>\r\n        </div>\r\n        <p class=\"viz-note\">出典:『美容皮膚Q&A』(川田暁 編著)</p>\r\n      </div>",
    sources: [
      { label: "『美容皮膚Q&A』(川田暁 編著)" },
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子・西本周平)" }
    ]
  },
  {
    title: "「バリア機能」が世界の美容キーワードに。でもやりすぎ注意という話",
    date: "2026-09-17",
    conclusion: "世界の美容市場は今、肌のバリア機能と微生物叢(マイクロバイオーム)を軸に急成長しているが、「足しすぎるケア」が逆に皮膚を傷つけている実態もあり、成分選びより肌そのものの土台を守る視点が重要になっている。",
    body: "実は今、世界の美容業界でいちばん熱いキーワードは「新成分」でも「新デバイス」でもなく、地味な響きの「肌のバリア機能」だったりします。\r\n\r\n皮膚の表面には、水分の蒸発を防ぎ、外部刺激から体を守るバリアがあります。これがスキンケア成分の宣伝文句から、皮膚科医が語る「本丸」のテーマへと格上げされたのがここ数年の動きです。数字で見てもそれは明らかで、世界のスキンケア市場は2026年の約2154億ドルから2036年には4678億ドルへ、年8.1%前後の成長が見込まれています。さらに細かく見ると、皮膚の常在菌に着目した「マイクロバイオームスキンケア」市場は2026年の約16億ドルから、年18%を超えるペースで拡大中。皮膚の上に暮らす目に見えない菌たちの存在が、バリア機能の維持に一役買っているという研究が後押ししています。\r\n\r\n重要です。\r\n\r\nこれは「新しい流行り成分」ではなく、皮膚科学そのものへの理解が消費者レベルまで降りてきたという変化です。セラミドやビタミンB3(ナイアシンアミド)配合の製品が、マス向けブランドにまで一気に広がったのもこの流れの一部。\r\n\r\n一方で、プロとして気になる動きもあります。\r\n\r\n- SNSで話題の「10ステップ以上」の重ねづけルーティン\r\n- レチノール・酸・ビタミンCなどの活性成分を同時に大量投入\r\n- 毎日の過度な角質ケア(オーバー・エクスフォリエーション)\r\n\r\nこうした行動が原因で、皮膚科に駆け込む患者が実際に増えているという報告が海外で相次いでいます。皮膚を「攻める」ケアが加速するほど、逆にバリアを壊してしまうという皮肉な構図です。\r\n\r\n私の評価としては、バリア機能・マイクロバイオームへの注目そのものは今後も定着していくと見ています。科学的根拠が積み上がってきている分野だからです。ただし「バリアケア製品を足す」だけでは本末転倒。まずは今使っている製品の数と頻度を見直すこと、そして「治す」より先に「壊さない」を意識すること。それが、遠回りのようでいちばん確実な近道です。",
    visual: "<div class=\"viz\">\r\n        <p class=\"viz-title\">図:バリア関連市場の成長スピード比較(年平均成長率)</p>\r\n        <div class=\"viz-bars\">\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">スキンケア市場全体</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:44%\"></span></span>\r\n            <span class=\"bar-value\">年8.1%成長</span>\r\n          </div>\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">皮膚バリア市場</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:37%\"></span></span>\r\n            <span class=\"bar-value\">年6.8%成長</span>\r\n          </div>\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">マイクロバイオームスキンケア</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\r\n            <span class=\"bar-value\">年18.7%成長</span>\r\n          </div>\r\n        </div>\r\n        <p class=\"viz-note\">出典:Future Market Insights「Skincare Market」、MarkWide Research「Skin Barrier Market」、Research and Markets「Microbiome Skincare Product Market Report」</p>\r\n      </div>\r\n      <div class=\"viz\">\r\n        <p class=\"viz-title\">統計:知っておきたい肌バリアの数字</p>\r\n        <div class=\"viz-stats\">\r\n          <div class=\"stat-tile\">\r\n            <span class=\"stat-value\">62%</span>\r\n            <span class=\"stat-label\">マイクロバイオーム配合製品を認知する消費者の割合(2025年、2020年は38%)</span>\r\n          </div>\r\n          <div class=\"stat-tile\">\r\n            <span class=\"stat-value\">467.8億ドル</span>\r\n            <span class=\"stat-label\">→ 2036年の世界スキンケア市場予測(2026年は215.4億ドル)</span>\r\n          </div>\r\n          <div class=\"stat-tile\">\r\n            <span class=\"stat-value\">毎日の角質ケア</span>\r\n            <span class=\"stat-label\">米国の皮膚科でバリア損傷の主因とされる行動の一つ</span>\r\n          </div>\r\n        </div>\r\n      </div>",
    sources: [
      { label: "Future Market Insights「Explore the Global Skincare Market — Analysis of Key Trends, Regional Growth, Top Players, and a 10-Year Forecast from 2026 to 2036」", url: "https://www.futuremarketinsights.com/reports/skincare-market" },
      { label: "MarkWide Research「Skin Barrier Market Size, Share, and Industry Trends Forecast 2026-2036」", url: "https://markwideresearch.com/skin-barrier-market" },
      { label: "Research and Markets「Microbiome Skincare Product Market Report 2026」", url: "https://www.researchandmarkets.com/reports/6215713/microbiome-skincare-product-market-report" },
      { label: "Skinobs Cosmetics Testing News「Skin barrier claims in 2026: market trends and testing standards」", url: "https://news.skinobs.com/en/skin-barrier-claims-in-2026-market-trends-and-testing-standards/" },
      { label: "Forefront Dermatology「TikTok Skincare Routines Are Filling Dermatology Offices — Here's Why」", url: "https://forefrontdermatology.com/tiktok-skincare-routines-are-filling-dermatology-offices/" }
    ]
  },
  {
    title: "生理前の肌荒れ、気のせいじゃなかった。女性ホルモンが肌を動かす仕組み",
    date: "2026-09-16",
    conclusion: "月経周期に伴うエストロゲンとプロゲステロンの増減が皮脂量や肌のハリを周期的に変化させており、月経前に肌が荒れやすくなるのには生理学的な裏付けがあります。",
    body: "「生理前になると決まって同じ場所にニキビができる」という感覚、実はれっきとした根拠があります。月経周期はだいたい28日前後(26〜30日は正常範囲とされます)で、その中でエストロゲンとプロゲステロンという2種類の女性ホルモンの分泌量が波のように上下しています。エストロゲンは皮下脂肪の発育を助けたり肌のハリを支えたりするほか、皮脂腺の働きを抑える方向にも働くホルモンです。一方、月経前の黄体期に増えるプロゲステロンは男性ホルモンに似た性質を持ち、体温を上げたり皮脂腺を活発にしたりする働きがあるとされています。月経前症候群(PMS)は生理の3〜10日前から始まることが多いとされ、ちょうどこの時期にプロゲステロンが優位になることで皮脂分泌が増え、ニキビや肌荒れが悪化しやすくなる、というわけです。肌への影響を左右するのはホルモンの絶対量だけでなく、男性ホルモンと女性ホルモンの「比率」だとも言われています。同じ仕組みは妊娠中にも働き、エストロゲンの急増で妊娠性の肝斑や色素沈着が起こることがありますが、これらの多くは出産後1〜2ヶ月ほどで自然に消退していくとされています。肌の調子が悪いなと感じたら、スキンケアを変える前にまずカレンダーを見返してみるのもよさそうです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:月経周期のフェーズとホルモン・肌への影響の傾向</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>フェーズ</th><th>主なホルモンの動き</th><th>肌への影響の傾向</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>月経期</td><td>両ホルモンとも低下</td><td>ハリ・うるおいが落ちやすい</td></tr>\n              <tr><td>卵胞期</td><td>エストロゲンが上昇</td><td>皮脂が落ち着き調子が上がりやすい</td></tr>\n              <tr><td>排卵期</td><td>エストロゲンがピーク</td><td>ハリ・ツヤが出やすい</td></tr>\n              <tr><td>黄体期(生理前)</td><td>プロゲステロンが優位に</td><td>皮脂↑、ニキビ・肌荒れ(PMS)</td></tr>\n            </tbody>\n          </table>\n        </div>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:知っておきたい数字</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">26〜30日</span>\n            <span class=\"stat-label\">月経周期の正常範囲の目安(平均28日前後)</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">3〜10日前</span>\n            <span class=\"stat-label\">PMS(月経前症候群)による肌荒れが始まりやすい時期</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">産後1〜2ヶ月</span>\n            <span class=\"stat-label\">妊娠性肝斑の多くが自然に消退するまでの目安</span>\n          </div>\n        </div>\n      </div>\n    ",
    sources: [
      { label: "『美容のヒフ科学』(安田利顕)" },
      { label: "『美容の科学』(日本コスメティック協会)" }
    ]
  },
  {
    title: "その洗顔、実は逆効果かも。クレンジング・洗顔の「量と温度」あるある誤解",
    date: "2026-09-17",
    conclusion: "クレンジングも洗顔も「少なめ・熱め」より「たっぷり・ぬるめ」が肌への摩擦と乾燥を防ぐ基本で、思い込みで逆をしている人は少なくなさそうです。",
    body: "「クレンジングは摩擦を減らすために少なめに」「洗顔は朝、水だけで十分」——こうした思い込み、実は肌への負担を増やしているかもしれません。クレンジング料は量が少ないと肌の上で滑らずこすれてしまい、摩擦による色素沈着の原因にもなります。目安はクリームタイプでさくらんぼ1粒大、オイルタイプで500円玉大ほど。肌の上でスルスル動くくらいたっぷり使うのが正解です。ウォータープルーフの日焼け止めやファンデーションを使った日は、洗顔料だけで落とそうとして余計にこすってしまう前に、クレンジング料に頼るほうが肌にはやさしいはず。洗顔のお湯は熱いほうがさっぱりする気がしますが、皮脂が溶け出すのはおよそ30℃前後からなので、32〜34℃のぬるま湯がちょうどいいバランスとされています。熱すぎると必要な皮脂まで奪って乾燥を招きます。泡立てネットに固形石けんを直接こすりつけると、ネットに保湿成分が余分に取られて肌の水分蒸発量が増えるとも言われるため、まず手のひらで石けんを転がしてから泡立てるのがコツ。目安は「レモン1個分」のきめ細かい泡です。そして見落としがちなのが、髪の生え際・フェイスライン・首まわりのすすぎ残し。洗い終えたと思ってからもう一往復流すひと手間が、ニキビや肌荒れの予防につながるようです。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:クレンジング・洗顔の「あるある誤解」</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>項目</th><th>よくある思い込み</th><th>実は</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>クレンジングの量</td><td>少なめの方が肌に優しい</td><td>たっぷりのせてスルスル動く量が正解</td></tr>\n              <tr><td>洗顔のお湯</td><td>熱いお湯でさっぱり落とす</td><td>32〜34℃のぬるま湯が皮脂を落としつつ乾燥を防ぐ</td></tr>\n              <tr><td>泡立て方</td><td>ネットに石けんを直接こすりつける</td><td>手のひらで転がしてからネットで泡立てる</td></tr>\n              <tr><td>すすぎ</td><td>顔全体を流せば完了</td><td>生え際・フェイスライン・首をもう一往復</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『コスメの教科書』(日本化粧品検定協会)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:覚えておきたい目安</p>\n        <div class=\"viz-stats\">\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">32〜34℃</span>\n            <span class=\"stat-label\">洗顔・すすぎに適したお湯の温度</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">レモン1個分</span>\n            <span class=\"stat-label\">きめ細かい洗顔の泡の目安量</span>\n          </div>\n          <div class=\"stat-tile\">\n            <span class=\"stat-value\">500円玉大</span>\n            <span class=\"stat-label\">オイルタイプのクレンジング料の使用量目安</span>\n          </div>\n        </div>\n      </div>\n    ",
    sources: [
      { label: "『コスメの教科書』(日本化粧品検定協会)" },
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子)" }
    ]
  },
  {
    title: "男性の肌、実は「厚いのに紫外線に弱い」ってご存知でしたか?",
    date: "2026-09-18",
    conclusion: "男性の肌は女性より角層が厚く皮脂も多い一方で紫外線への感受性はむしろ高く、スキンケア習慣の差がシミ・シワの早期化につながっている可能性があります。",
    body: "「男性の肌は厚くて丈夫だから紫外線対策なんて要らない」というイメージ、実はちょっと危ういかもしれません。男性の表皮や角層は女性より厚みがあり、皮脂の分泌量も思春期以降で女性のおよそ2倍、20〜30代でピークを迎えたあとも高い水準が続くとされています。ところが紫外線に対しては事情が逆で、肌が赤くなり始める紫外線量の目安である最小紅斑量(MED)は男性が111mJ/cm²、女性が143mJ/cm²というデータがあり、数値が小さいほど少ない紫外線量でも赤みが出やすいことを意味します。つまり「厚い肌」であっても、紫外線への感受性はむしろ女性より高いというわけです。それにもかかわらず、基礎化粧品を習慣的に使っていると答えた男性はわずか2.5%(女性は39.9%)という調査もあり、関心の低さが数字にはっきり表れています。男性のシミ・シワは女性より早い30〜40代で目立ち始めやすいという指摘もあるので、この差は軽視できません。さらに毎日のヒゲ剃りは肌に細かな傷をつくり、水分の蒸発量を増やしてきめを乱す一因にもなるとされています。電気シェーバーとカミソリで肌への負担にほぼ差はないという報告もあるので、道具選びより剃った後の保湿を習慣にする方が近道かもしれません。",
    visual: "\n      <div class=\"viz\">\n        <p class=\"viz-title\">表:男女の肌の違い(傾向)</p>\n        <div class=\"viz-table-wrap\">\n          <table class=\"viz-table\">\n            <thead>\n              <tr><th>項目</th><th>男性</th><th>女性</th></tr>\n            </thead>\n            <tbody>\n              <tr><td>皮脂分泌量(思春期以降)</td><td>女性の約2倍</td><td>基準</td></tr>\n              <tr><td>最小紅斑量(MED)</td><td>111 mJ/cm²</td><td>143 mJ/cm²</td></tr>\n              <tr><td>基礎化粧品の習慣的使用率</td><td class=\"num\">2.5%</td><td class=\"num\">39.9%</td></tr>\n            </tbody>\n          </table>\n        </div>\n        <p class=\"viz-note\">出典:『美容の科学』(日本コスメティック協会)</p>\n      </div>\n      <div class=\"viz\">\n        <p class=\"viz-title\">図:紫外線で赤くなり始める量(MED)の男女差</p>\n        <div class=\"viz-bars\">\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">男性</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:78%\"></span></span>\n            <span class=\"bar-value\">111 mJ/cm²</span>\n          </div>\n          <div class=\"bar-row\">\n            <span class=\"bar-label\">女性</span>\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\n            <span class=\"bar-value\">143 mJ/cm²</span>\n          </div>\n        </div>\n        <p class=\"viz-note\">数値が小さいほど、少ない紫外線量で赤みが出やすい(=感受性が高い)ことを示す。出典:『美容の科学』(日本コスメティック協会)</p>\n      </div>\n    ",
    sources: [
      { label: "『美容の科学』(日本コスメティック協会)" },
      { label: "『美容のヒフ科学』(安田利顕)" }
    ]
  },
  {
    title: "医療脱毛、なぜ1回で終わらないの?「毛周期」という体内時計の話",
    date: "2026-09-26",
    conclusion: "医療脱毛は肌の状態ではなく毛が持つ「成長期・退行期・休止期」という周期に合わせて効果が出るため、複数回の通院が必要になるのは自然な仕組みです。",
    body: "「1回照射すれば毛がなくなる」と思って医療脱毛を始め、「思ったより通う回数が多い」と拍子抜けする人は少なくないようです。実はこれ、施術の質うんぬんより毛そのものの仕組みによるところが大きいのです。\r\n\r\n私たちの体毛は、ずっと同じペースで伸び続けているわけではなく、「成長期」「退行期」「休止期」という段階を順番に繰り返しています。頭髪の場合は成長期が2〜6年と長く続き、全体の8〜9割の毛がこの段階にありますが、眉毛やまつげのように成長期が100日程度しかなく、常に1割ほどの毛しか成長期に入っていない部位もあります。レーザー脱毛は、毛に含まれる色素(メラニン)に反応して熱を伝え、毛を作り出す組織にダメージを与える仕組みです。ところがこの仕組みがしっかり働くのは、毛根がまだ活動している成長期の毛に限られ、眠っている休止期の毛にはほとんど効果が及びません。つまり同じタイミングで肌に生えている毛の中にも、今効きやすい毛と、今は反応しにくい毛が混在しているわけです。だからこそ何回かに分けて通い、休んでいた毛が次の成長期に入るタイミングを狙って照射を重ねていく必要があります。\r\n\r\n照射方式にもいくつか種類があり、単発の高出力で毛根を狙う「ショット式」は効果を実感しやすい一方で痛みがやや強め、低出力をじわじわ当てる「蓄熱式」は痛みが少なく産毛や地黒の肌にも扱いやすいとされています。皮膚を吸引しながら照射する「吸引式」は赤みが出にくい工夫がされたタイプです。どの方式が向いているかは毛質や肌質によって変わるため、カウンセリングで確認しておくと安心材料になりそうです。\r\n\r\n施術後にポツポツと毛が抜け落ちる時期が来ても、それは新しい成長期の毛が押し出されているだけの自然な経過であることが多く、慌てて心配する必要はないとされています。回数の多さにがっかりする前に、毛周期という体内時計に付き合っている最中なのだと捉えると、通院への納得感も変わってきそうです。",
    visual: "<div class=\"viz\">\r\n        <p class=\"viz-title\">表:医療脱毛のレーザー方式比較</p>\r\n        <div class=\"viz-table-wrap\">\r\n          <table class=\"viz-table\">\r\n            <thead>\r\n              <tr><th>方式</th><th>特徴</th><th>痛み</th></tr>\r\n            </thead>\r\n            <tbody>\r\n              <tr><td>ショット式(単発式)</td><td>高出力を単発照射し毛根にダメージ</td><td>やや強め</td></tr>\r\n              <tr><td>蓄熱式</td><td>低出力を連続照射しじわじわ加熱</td><td>少なめ</td></tr>\r\n              <tr><td>吸引式</td><td>皮膚を吸引しながら照射、赤みを抑制</td><td>比較的少ない</td></tr>\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n        <p class=\"viz-note\">出典:『美容皮膚Q&A』(川田暁 編著)</p>\r\n      </div>\r\n      <div class=\"viz\">\r\n        <p class=\"viz-title\">図:部位による毛周期(成長期)の割合の違い</p>\r\n        <div class=\"viz-bars\">\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">頭髪</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:85%\"></span></span>\r\n            <span class=\"bar-value\">成長期が全体の80〜90%</span>\r\n          </div>\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">眉毛・まつげ</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:10%\"></span></span>\r\n            <span class=\"bar-value\">成長期は約1割のみ</span>\r\n          </div>\r\n        </div>\r\n        <p class=\"viz-note\">出典:『美容のヒフ科学』(安田利顕)</p>\r\n      </div>",
    sources: [
      { label: "『美容皮膚Q&A』(川田暁 編著)" },
      { label: "『美容のヒフ科学』(安田利顕)" }
    ]
  },
  {
    title: "その「しみ」、原因は本当に紫外線だけ?見分け方で変わるケアの話",
    date: "2026-09-30",
    conclusion: "しみは紫外線による老人性色素斑だけでなく、女性ホルモンが関わる肝斑や、ニキビ跡などの炎症後色素沈着まで原因の異なる複数のタイプがあり、見分け方によって適したケアが変わってきます。",
    body: "「しみ=紫外線のせい」というイメージを持っている方は多いのではないでしょうか。たしかに紫外線は大きな原因のひとつですが、実はしみにはいくつかのタイプがあり、それぞれ肌の中で起きていることが違います。\r\n\r\nまず代表的なのが、頬や手の甲などにできる茶色い斑点で、長年の紫外線ダメージによって表皮にメラニンが蓄積し、さらに肌の生まれ変わり(ターンオーバー)が落ちることで排出されにくくなったものです。40代以降に増え始め、加齢のサインとして受け取られやすいタイプです。\r\n\r\n一方で、30〜40代の女性の頬に左右対称にふわっと広がる茶色っぽさは、これとは別の仕組みで起きていることがあります。女性ホルモンの影響でメラニンを作る細胞が活発になるタイプで、妊娠中や服薬中に濃くなったり、紫外線だけでなく洗顔時の摩擦でも悪化しやすいという特徴があります。このタイプは強い刺激を与えるケアがかえって逆効果になることもあるため、こすらない洗顔や優しい紫外線対策が土台になります。\r\n\r\nさらに、ニキビや虫刺されなど肌の炎症がきっかけでできる茶色い跡もあり、これは炎症が刺激となってメラニンが過剰に作られた結果です。多くは数カ月〜半年ほどで自然に薄くなっていくとされています。\r\n\r\nそもそもメラニンは紫外線から肌の細胞やDNAを守るための防御反応として作られる色素で、「肌を守ろうとした結果の副産物」とも言えます。だからこそ根本的な予防は共通していて、紫外線対策と、肌をこすらない優しい習慣がベースになります。ただし上記のようにタイプによって悪化させる要因や適したケアの方向性が異なるため、「自分のしみがどのタイプに近いか」を知っておくことが、遠回りしないケア選びの第一歩になりそうです。",
    visual: "<div class=\"viz\">\r\n      <p class=\"viz-title\">表:しみの主なタイプと特徴</p>\r\n      <div class=\"viz-table-wrap\">\r\n        <table class=\"viz-table\">\r\n          <thead>\r\n            <tr><th>タイプ</th><th>できやすい部位・年代</th><th>主な原因</th></tr>\r\n          </thead>\r\n          <tbody>\r\n            <tr><td>老人性色素斑(日光黒子)</td><td>頬・手の甲/40代以降</td><td>長年の紫外線蓄積・ターンオーバー低下</td></tr>\r\n            <tr><td>肝斑</td><td>両頬に左右対称/30〜40代女性</td><td>女性ホルモンの影響・摩擦</td></tr>\r\n            <tr><td>炎症後色素沈着</td><td>ニキビ・傷跡など</td><td>炎症刺激による一時的なメラニン過剰</td></tr>\r\n          </tbody>\r\n        </table>\r\n      </div>\r\n      <p class=\"viz-note\">出典:『美容皮膚Q&A』(川田暁)、『あたらしい美容皮膚科学』(日本美容皮膚科学会)をもとに作成</p>\r\n    </div>",
    sources: [
      { label: "『美容皮膚Q&A』(川田暁)" },
      { label: "『あたらしい美容皮膚科学』(日本美容皮膚科学会)" }
    ]
  },
  {
    title: "日焼け止め派は本当にビタミンD不足になる?時間で考えると答えが見える",
    date: "2026-10-01",
    conclusion: "紫外線はビタミンD合成に欠かせない一方で肌老化の主因でもあるため、短時間だけ意識的に浴びる工夫と日焼け止めは十分に両立できます。",
    body: "「日焼け止めを毎日ちゃんと塗っているのに、健康診断でビタミンD不足を指摘された」という話を聞くことがあります。実はビタミンDは、紫外線のうちUVB波長が肌に当たることで、皮膚にある前駆体が活性化されて作られる成分です。紫外線=美容の大敵というイメージが強いぶん、「全く浴びない」のも体にとっては困りもの、というのが実際のところです。\r\n\r\nとはいえ、紫外線による肌老化(いわゆる光老化)は肌の老化全体の8割近くを占めるとの報告もあるほど影響が大きいもの。UVBは炎症や日焼けだけでなくDNAへのダメージにも関わり、UVAはコラーゲンやエラスチンを傷つけてシワ・たるみを進めます。「せっかくなら日光浴でビタミンDを」と長時間浴びてしまうと、得られる量以上に肌へのダメージの方が大きくなりかねません。\r\n\r\nポイントは、ビタミンD合成に必要な時間が想像以上に短いということです。真冬の正午に両手の甲だけを日光に当てた場合、那覇ではわずか8分ほど、つくばで22分ほど、紫外線量が少ない札幌でも76分ほどで十分な量が作られるという目安が紹介されています。顔や体には日焼け止めをしっかり塗りつつ、手の甲など狭い範囲を数分〜数十分だけ日光に当てたり、食事やサプリでも補ったりする組み合わせなら、無理なくバランスを取れそうです。「日焼け止め=ビタミンD不足」と決めつける前に、浴びる時間と範囲を見直してみる価値がありそうです。",
    visual: "<div class=\"viz\">\r\n        <p class=\"viz-title\">図:ビタミンD合成に必要な日光浴時間の目安(真冬正午・両手の甲のみ)</p>\r\n        <div class=\"viz-bars\">\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">那覇</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:11%\"></span></span>\r\n            <span class=\"bar-value\">約8分</span>\r\n          </div>\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">つくば</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:29%\"></span></span>\r\n            <span class=\"bar-value\">約22分</span>\r\n          </div>\r\n          <div class=\"bar-row\">\r\n            <span class=\"bar-label\">札幌</span>\r\n            <span class=\"bar-track\"><span class=\"bar-fill\" style=\"width:100%\"></span></span>\r\n            <span class=\"bar-value\">約76分</span>\r\n          </div>\r\n        </div>\r\n        <p class=\"viz-note\">季節・時間帯により変動する目安値です。過度な日光浴は不要とされています。</p>\r\n      </div>",
    sources: [
      { label: "『コスメの教科書』(日本化粧品検定協会)" },
      { label: "『あたらしい美容皮膚科学』(日本美容皮膚科学会)" }
    ]
  },
  {
    title: "毛穴は「縮む」の?洗顔・引き締め・ケアの誤解",
    date: "2026-10-06",
    conclusion: "毛穴は冷水や収れん化粧水で恒久的に縮むものではなく、皮脂の酸化や詰まりを防ぐ毎日の洗顔と、必要に応じた皮膚科での治療が現実的な対処法です。",
    body: "鏡を見るたびに気になる毛穴。「冷たい水で洗えば引き締まる」「収れん化粧水を使えば小さくなる」と聞いたことはありませんか?実はこれ、半分だけ本当の話です。\r\n\r\n冷水や収れん化粧水で毛穴が小さく見えるのは、あくまで一時的な反応です。肌の温度が戻れば、毛穴も元の状態に戻ってしまいます。つまり、こうした方法で毛穴が恒久的に小さくなるわけではない、というのが化粧品の専門書での整理です。\r\n\r\nでは、毛穴が目立つ原因は何でしょうか。ポイントのひとつが「皮脂の酸化」です。寝ている間に出た皮脂や、前夜に塗ったスキンケアの油分は、ぬるま湯だけでは落としきれないことがあります。それが酸化すると、毛穴の開き、くすみ、ざらつき、ニキビなどのきっかけになるとされています。そのため、朝も洗顔料を使うのが基本です(乾燥や敏感な状態のときは例外もあります)。\r\n\r\n洗い方にもコツがあります。皮脂は30℃前後から溶け出すため、32〜34℃のぬるま湯がちょうどよい温度です。熱いお湯は皮脂を取りすぎて、あとの乾燥を招きます。\r\n\r\n毛穴が詰まると「面皰(コメド)」と呼ばれる状態になります。毛穴が閉じたままのものが白ニキビ、開いて空気に触れたものが黒ニキビです。ここで気をつけたいのが、自分で無理につぶすこと。芯を出しきれずに毛穴を傷つけ、跡が残ったり、細菌感染で悪化したりすることがあります。気になる場合は、医療機関での処置という選択肢があることも覚えておいてください。\r\n\r\n「いくらケアしても気になる」という場合は、皮膚科や美容皮膚科で相談する方法もあります。IPL(さまざまな波長を含む光を使う治療)やフラクショナルレーザーなどが、毛穴の開きの悩みに応用されることがあります。ただし、肝斑がある方ではIPLでかえって目立つことがあるなど、向き不向きがあるため、医師と相談しながら進めると安心です。\r\n\r\n毛穴は肌にとって必要な出入り口です。「ゼロにする」のではなく、「詰まらせない・酸化させない」という視点で、今日の洗顔を少しだけ見直してみませんか。",
    visual: "<div class=\"viz\">\r\n      <p class=\"viz-title\">表:毛穴ケアの「よくある誤解」と実際のところ</p>\r\n      <div class=\"viz-table-wrap\">\r\n        <table class=\"viz-table\">\r\n          <thead>\r\n            <tr><th>よくある思い込み</th><th>実際のところ</th></tr>\r\n          </thead>\r\n          <tbody>\r\n            <tr><td>冷水や収れん化粧水で毛穴は小さくなる</td><td>肌温が戻ると元に戻る一時的な変化</td></tr>\r\n            <tr><td>朝はぬるま湯だけで十分</td><td>酸化した皮脂が残りやすく、朝も洗顔料が基本</td></tr>\r\n            <tr><td>熱めのお湯のほうがさっぱり洗える</td><td>32〜34℃が目安。熱すぎると乾燥を招く</td></tr>\r\n            <tr><td>ニキビや詰まりは自分で押し出す</td><td>跡や悪化の原因に。処置は医療機関で</td></tr>\r\n          </tbody>\r\n        </table>\r\n      </div>\r\n      <p class=\"viz-note\">出典:『コスメの教科書』(日本化粧品検定協会)、『美容皮膚Q&A』(川田暁)をもとに作成</p>\r\n    </div>",
    sources: [
      { label: "『コスメの教科書』(日本化粧品検定協会)" },
      { label: "『美容皮膚Q&A』(川田暁)" }
    ]
  },
  {
    title: "洗いすぎも洗い足りないも肌荒れのもと?朝晩の洗顔、ちょうどいい回数と時間",
    date: "2026-10-07",
    conclusion: "洗顔は「たくさん・強く・長く」ではなく、朝晩1回ずつ、短時間でやさしく洗い、すすぎ方と洗う順番まで整えるのが肌荒れを防ぐ近道です。",
    body: "肌をきれいにしたくて、洗顔を1日に何度もしたり、あぶらとり紙で皮脂をこまめに取ったりしていませんか。これは皮脂を取りすぎて肌のバリア機能を弱め、かえってニキビや肌荒れを招きやすい「あるある」として、皮膚科の現場でも注意が呼びかけられています。一方で、「朝は水かぬるま湯だけで十分」という考え方も、基本的には当てはまりにくいようです。寝ている間に出た皮脂や前夜のスキンケアの油分は、お湯だけでは落ちきらず、残ったまま酸化するとくすみやざらつき、毛穴の目立ちにつながるとされます。つまり、朝と夜の1日2回、洗顔料を使うのが基本。乾燥や敏感が強い日だけ調整する、くらいが現実的です。ただし、長く洗えばよいわけではありません。皮膚科の指導例では、泡をのせてなでる時間は10〜30秒ほどが目安とされ、長すぎるとバリアを傷めやすくなります。すすぎ方にも落とし穴があります。シャワーを顔に直接当てると水圧が強く、必要な油分まで流れてしまうので、手にためたぬるま湯をやさしくかけるのがおすすめです。シャワーを使うときも、同じ場所に3秒以上当て続けないのがコツです。さらに、洗う順番は「髪→顔→体」。先に顔を洗ってしまうと、あとから流れてくるシャンプーやトリートメントの残りが顔につき、生え際やフェイスラインの肌荒れの原因になることがあります。洗顔は「適度に・やさしく・短く」。まずは回数と時間を振り返ることから、小さく見直してみてはいかがでしょうか。",
    visual: "<div class=\"viz\">\r\n  <p class=\"viz-title\">表:洗顔の習慣、見直しポイント</p>\r\n  <div class=\"viz-table-wrap\">\r\n    <table class=\"viz-table\">\r\n      <thead>\r\n        <tr><th>項目</th><th>ありがちな習慣</th><th>見直しの目安</th></tr>\r\n      </thead>\r\n      <tbody>\r\n        <tr><td>回数</td><td>気になるたびに何度も洗う、あぶらとり紙を多用する</td><td>朝晩の1日2回が基本</td></tr>\r\n        <tr><td>朝の洗顔</td><td>水かぬるま湯だけで済ませる</td><td>夜間の皮脂が残りやすいので洗顔料も使う(乾燥・敏感時は調整)</td></tr>\r\n        <tr><td>洗う時間</td><td>しっかり洗おうと長めに洗う</td><td>10〜30秒ほどやさしくなでる</td></tr>\r\n        <tr><td>すすぎ</td><td>シャワーを顔に直接当てる</td><td>手にためたぬるま湯で。シャワーなら同じ場所に3秒以上当てない</td></tr>\r\n        <tr><td>順番</td><td>顔を先に洗う</td><td>髪→顔→体の順で、シャンプーの残りを防ぐ</td></tr>\r\n      </tbody>\r\n    </table>\r\n  </div>\r\n  <p class=\"viz-note\">出典:『コスメの教科書』(日本化粧品検定協会)、『やさしく伝えるスキンケア実践ガイド』(野村有子)</p>\r\n</div>",
    sources: [
      { label: "『コスメの教科書』(日本化粧品検定協会)" },
      { label: "『やさしく伝えるスキンケア実践ガイド』(野村有子)" }
    ]
  },
  {
    title: "敏感肌の洗顔料、成分より先に見直したい「洗い方」3つの基本",
    date: "2026-10-10",
    conclusion: "敏感肌の洗顔は、低刺激な洗顔料を選ぶことに加え、たっぷりの泡・32〜34℃のぬるま湯・こすらないことを守れば、肌への負担を大きく減らせます。",
    body: "「敏感肌用」と書かれた洗顔料を選んだのに、肌がつっぱる、ヒリヒリする。そんな経験はありませんか。実は、洗顔料そのものより「洗い方」が肌荒れの引き金になっていることも少なくありません。\r\n\r\nまず選び方です。皮膚科の現場では、無香料で敏感肌向けに作られたものが基本とされています。クレンジングと洗顔が1本になったタイプは刺激が強めのことが多いため、慎重に選びたいところです。また、赤みやかゆみが出やすい方は、香料やアルコール、スクラブ入りのものは避けるのが無難です。なお「無添加」という表示だけでは安全とは言い切れません。何が入っていないのか、具体的な表示を確認してみてください。\r\n\r\n次に洗い方です。ポイントは3つあります。\r\n\r\n1つ目は「泡」。洗顔料はレモン1個分ほどのきめ細かい泡にして、泡を肌の上で転がすように、手のひらでなでるだけにします。肌をこする摩擦は、バリア機能を傷つける大きな要因です。\r\n\r\n2つ目は「温度」。皮脂は30℃前後でとけ始めるため、32〜34℃のぬるま湯がちょうどよい温度です。熱いお湯は必要な皮脂まで流してしまい、洗顔後の乾燥につながります。\r\n\r\n3つ目は「すすぎ」。シャワーを顔に直接当てると水圧が強すぎるため、手にためたぬるま湯でやさしくすすぎましょう。生えぎわやフェイスライン、あご下はすすぎ残しが出やすい場所です。\r\n\r\n最後に、洗顔後は時間をあけずに保湿を。お風呂上がりや洗顔後の肌は、数十分で入浴前より乾いてしまいます。\r\n\r\n肌の調子が悪い日は、無理に完璧を目指さなくて大丈夫です。まずは「こすらない」ことから始めてみてください。赤みやヒリヒリが続くときは、早めに皮膚科へ相談しましょう。",
    visual: "<div class=\"viz\"><p class=\"viz-title\">敏感肌の洗顔、基本の3ポイント</p><table class=\"viz-table\"><thead><tr><th>ポイント</th><th>目安</th><th>理由</th></tr></thead><tbody><tr><td>泡</td><td>レモン1個分のきめ細かい泡</td><td>摩擦を減らし、バリア機能を守る</td></tr><tr><td>温度</td><td>32〜34℃のぬるま湯</td><td>皮脂は30℃前後でとけ、乾燥も防げる</td></tr><tr><td>すすぎ</td><td>手にためた湯で、生えぎわ・あご下まで</td><td>水圧の刺激とすすぎ残しを防ぐ</td></tr></tbody></table></div>",
    sources: [
      { label: "コスメの教科書(日本化粧品検定協会)" },
      { label: "患者さんの疑問から読みとく やさしく伝える スキンケア実践ガイド(野村有子・西本周平)" }
    ]
  },
  {
    title: "洗顔の正解は「ぬるま湯・たっぷりの泡・こすらない」",
    date: "2026-10-13",
    conclusion: "洗顔は、32〜34℃のぬるま湯と、きめ細かい泡と、こすらない手つきの3つをそろえると、肌への負担を抑えながら汚れを落とせます。",
    body: "洗顔は毎日のことだからこそ、ちょっとした思い込みが肌に響きます。\r\n\r\nまずは温度です。熱いお湯のほうがさっぱりする気がしますが、皮脂は30℃前後でゆるみ始めるため、32〜34℃のぬるま湯で十分に落ちます。熱すぎると必要な皮脂まで流れてしまい、洗顔後のつっぱりにつながります。\r\n\r\n次に朝の洗顔です。「朝はぬるま湯だけ」という方もいますが、寝ている間に出た皮脂や、前夜のスキンケアの油分は、水だけでは落ちにくいものです。それらが酸化すると、ニキビやくすみ、ざらつきの一因になります。乾燥や敏感さが強い日を除けば、朝も洗顔料を使うのが基本です。\r\n\r\nそして一番大切なのが「こすらない」こと。泡はレモン1個分ほどのきめ細かさを目安にたっぷり作り、泡をクッションにして、なでるように洗います。固形石けんをネットに直接こすりつけると、石けんがネットに取られて肌の水分が逃げやすくなるというデータもあります。先に手のひらで石けんを転がし、残った分をネットで泡立てるのがコツです。\r\n\r\n見落としやすいのがすすぎです。生えぎわ、フェイスライン、あごの下は洗い残しが多く、肌荒れの原因になります。シャワーを顔に直接当てず、手にためたぬるま湯で、10回ほど丁寧に流しましょう。洗う順番は「髪→顔→体」にすると、シャンプーの残りが顔につくのを防げます。\r\n\r\n最後はタオルで押さえるように水気を取り、早めに保湿へ。時間がたつほど肌は乾いていきます。今日の小さな一歩は、洗面所のお湯の温度を、ほんの少し下げてみることです。",
    visual: "<div class=\"viz\">\r\n        <p class=\"viz-title\">表:洗顔で意識したい3つの目安</p>\r\n        <div class=\"viz-table-wrap\">\r\n          <table class=\"viz-table\">\r\n            <thead>\r\n              <tr><th>ポイント</th><th>目安</th></tr>\r\n            </thead>\r\n            <tbody>\r\n              <tr><td>洗顔・すすぎの湯温</td><td class=\"num\">32〜34℃</td></tr>\r\n              <tr><td>泡のきめ細かさ</td><td class=\"num\">レモン1個分</td></tr>\r\n              <tr><td>すすぎの回数(ニキビ肌向けの指導例)</td><td class=\"num\">10回ほど</td></tr>\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n        <p class=\"viz-note\">出典:『コスメの教科書』(日本化粧品検定協会)、『やさしく伝えるスキンケア実践ガイド』(野村有子・西本周平)</p>\r\n      </div>",
    sources: [
      { label: "コスメの教科書(日本化粧品検定協会)" },
      { label: "やさしく伝えるスキンケア実践ガイド(野村有子・西本周平)" }
    ]
  },
  {
    title: "脱毛の効果は「毛周期」で決まる?プロが教える通い方のコツ",
    date: "2026-10-15",
    conclusion: "脱毛の成否は機器やサロン選びだけでなく、成長期の毛を逃さない「毛周期」に合わせた間隔と回数で決まる。",
    body: "実は、いま生えている毛のうち、脱毛の光やレーザーに反応するのは「全体の一部」だけなんです。\r\n\r\n「ちゃんと通っているのに、また生えてきた」。そんな経験はありませんか?原因の多くは機器の性能ではなく、毛周期のタイミングにあります。\r\n\r\n## 毛周期とは?\r\n\r\n毛は一本ずつ、次のサイクルを繰り返しています。\r\n\r\n- 成長期(アナゲン):毛根と毛がつながり、色素(メラニン)が豊富な時期\r\n- 退行期:成長が止まり、毛根が縮んでいく時期\r\n- 休止期:毛が抜け、次の毛の準備をする時期\r\n\r\n脱毛の光が狙うのは、毛のメラニン。つまり、狙えるのは成長期の毛だけです。\r\n\r\n## 海外の情報から見えること\r\n\r\n海外の特許文献では、成長期の中ほどが施術に最適で、この時期の毛包は最もダメージを受けやすいとされています。臨床試験の登録情報でも、毛周期は部位で違い、脚は約40週と長く、顔(上唇)は最も短いと説明されています。\r\n\r\nだから、顔は短い間隔、脚やボディは長めの間隔で通うのが理にかなっています。クリニックの目安では、顔は4〜5週に一度、全体では約5週に一度と案内されることが多いようです。\r\n\r\nここで正直な評価を。この「間隔の目安」は、クリニックの経験則が中心で、厳密な比較試験で裏づけられたものではありません。私は「方向性は正しいが、数字は個人差の幅がある」と見ています。\r\n\r\n## プロの評価\r\n\r\n毛周期を意識する通い方は「効果的か」と聞かれれば、イエスです。理屈が明快で、今後も定着するでしょう。\r\n\r\n一方で、2003年の小規模な研究では、施術前の2週間にワックスで毛を抜くと効果が高まったという報告もありますが、対象は13人。これを根拠に自己処理を変えるのはおすすめしません。\r\n\r\n重要です。\r\n\r\n自己処理は、毛根が残るカミソリや電気シェーバーが基本。毛抜きや脱毛ワックスは、施術に必要な毛根の情報を失わせる場合があるので、サロンに確認しましょう。\r\n\r\n## 今日からできること\r\n\r\n- 部位ごとに通う間隔が違うことを、予約時に確認する\r\n- 回数が思ったより必要でも焦らない(毛周期がそろうまで時間がかかります)\r\n- 日焼けや肌荒れ中は、無理に予約を入れない\r\n\r\n脱毛は、毛周期との「タイミング勝負」。サイクルを味方にして、ムダなく通いましょう。",
    visual: "<div class=\"viz\"><p class=\"viz-title\">レーザー脱毛の世界市場規模(2025年推計・各社レポート比較/単位:億ドル)</p><div class=\"viz-bars\"><div class=\"viz-bar\"><span class=\"viz-label\">Fortune Business Insights</span><span class=\"viz-track\"><span class=\"viz-fill\" style=\"width:90%\"></span></span><span class=\"viz-value\">14.2</span></div><div class=\"viz-bar\"><span class=\"viz-label\">Global Market Insights</span><span class=\"viz-track\"><span class=\"viz-fill\" style=\"width:95%\"></span></span><span class=\"viz-value\">15.0</span></div><div class=\"viz-bar\"><span class=\"viz-label\">Coherent Market Insights</span><span class=\"viz-track\"><span class=\"viz-fill\" style=\"width:100%\"></span></span><span class=\"viz-value\">15.8</span></div></div><p class=\"viz-note\">調査会社により推計は異なるが、2025年は約14〜16億ドル。年平均成長率は約15〜19%と予測されている。</p></div>",
    sources: [
      { label: "Fortune Business Insights「Laser Hair Removal Market」", url: "https://www.fortunebusinessinsights.com/markt-f-r-laser-haarentfernung-103477" },
      { label: "Coherent Market Insights「Laser Hair Removal Market Size」", url: "https://www.coherentmi.com/industry-reports/laser-hair-removal-market/market-size" },
      { label: "IMARC Group「Laser Hair Removal Market Size, Share, Trends and Forecast 2025-2033」", url: "https://imarcgroup.com/laser-hair-removal-market" },
      { label: "PubMed「Effect of wax epilation before hair removal with a long-pulsed alexandrite laser: a pilot study」", url: "https://pubmed.ncbi.nlm.nih.gov/12562338/" },
      { label: "ClinicalTrials.gov「Clinical Investigation of Safety and Effectiveness of Emerald IPL device」", url: "https://clinicaltrials.gov/study/NCT03945383" }
    ]
  }
];

// build.js(Node)から読み込むためのエクスポート。ブラウザでは無視される。
if (typeof module !== "undefined") {
  module.exports = { ARTICLES };
}
