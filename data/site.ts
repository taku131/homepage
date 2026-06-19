export const profile = {
  name: "江原 拓郎",
  romanName: "Takuro Ehara",
  affiliation: "宮崎大学大学院 修士1年",
  tagline:
    "XR・3D再構成・コンピュータビジョンを通して、現実空間とデジタル空間をつなぐ技術を研究しています。",
  githubUrl: "https://github.com/",
};

export const researchTopics = [
  "RGB-Dカメラ",
  "3D再構成",
  "点群処理",
  "Gaussian Splatting",
  "NeRF",
  "姿勢推定",
  "コンピュータビジョン",
];

export const skills = {
  Programming: ["Python", "C / C++", "C#", "Java", "HTML", "CSS", "JavaScript"],
  "Tools / Frameworks": [
    "Unity",
    "Meta XR Interaction SDK",
    "XR Interaction Toolkit",
    "Google Colab",
    "OpenCV",
    "YOLO",
    "SAM / SAM2",
    "Git / GitHub",
    "Blender",
  ],
  "3D / Vision": [
    "RGB-D Camera",
    "Point Cloud",
    "NeRF",
    "Gaussian Splatting",
    "SMPL / SMAL",
    "Depth Data Processing",
  ],
};

export const portfolioItems = [
  {
    title: "RGB-Dカメラを用いた乳牛の3D再構成・姿勢推定",
    label: "Current Research",
    summary:
      "大学牧場における乳牛を対象に、RGB-Dカメラから取得した画像・深度情報を用いて、3D形状や姿勢を推定する研究に取り組んでいます。",
    details:
      "光条件の変化、ノイズ、遮蔽、欠損を含む実環境データに対して、NeRFやGaussian Splattingなどの3D再構成技術を応用し、点群や3Dモデルに骨格モデルをフィッティングすることで解析しやすい3D表現の構築を目指しています。",
    tags: ["RGB-D", "3D Reconstruction", "Gaussian Splatting", "Pose Estimation"],
  },
  {
    title: "MRを用いた家具配置支援アプリケーション",
    label: "Graduation Research",
    summary:
      "Meta Quest 3を用いて、現実空間に3D家具モデルを重畳表示し、家具配置の検討を直感的に行えるMRアプリケーションを開発しました。",
    details:
      "Unity上でレイキャスト、法線情報、バウンディングボックスを用いたスナップ処理を実装し、現実空間との幾何的な整合性を高めました。MR利用時と頭の中で想像する場合を比較し、意思決定時間、満足度、負担感などの観点から評価しました。",
    tags: ["Mixed Reality", "Meta Quest 3", "Unity", "UX Evaluation"],
  },
  {
    title: "研究室勤怠管理システムの開発・運用",
    label: "Development",
    summary:
      "研究室内で利用する勤怠管理システムについて、既存コードの理解からUI改善、打刻処理、保存処理の改善まで担当しました。",
    details:
      "実際に運用されるシステムとして、データベースの整合性や継続的な使いやすさを意識しながら、保守しやすいWebシステムへの改善に取り組みました。",
    tags: ["Web System", "Database", "UI Improvement", "Maintenance"],
  },
];

export const blogPosts = [
  {
    title: "RGB-Dデータから乳牛の3D形状を復元するためのメモ",
    date: "Coming Soon",
    excerpt:
      "研究で扱うRGB-Dカメラ、点群処理、欠損補完の考え方を整理する予定の記事です。",
    category: "Research",
  },
  {
    title: "MR家具配置アプリで実装したスナップ処理",
    date: "Coming Soon",
    excerpt:
      "レイキャスト、法線情報、バウンディングボックスを使って家具を床や壁へ自然に吸着させる処理を振り返ります。",
    category: "XR",
  },
  {
    title: "3D再構成と生成AIを組み合わせた制作支援への興味",
    date: "Coming Soon",
    excerpt:
      "Gaussian SplattingやNeRFなどの3D表現技術が、制作支援や空間コンピューティングへどうつながるかを考えます。",
    category: "Essay",
  },
];
