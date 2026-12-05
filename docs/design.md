# Visual Security Lab V2

駆け出しエンジニア向けのミッション攻略型学習環境。ダークネイビー、立体風SVG、青の正常通信、赤の問題通信、緑の防御。色だけでなくラベルも使用。

React / TypeScript / Vite / MUI / SVG / Motion / Zustand / React Router (HashRouter) / Lucide React / localStorage。Docker Compose、GitHub Pages。自動テスト・バックエンド・DB・実攻撃通信なし。

判定はPure TypeScriptでイベント列を生成し、画面はイベントを再生する。停止・再開・ステップ・速度変更を目標とする。正常→問題→対策→比較。SQLは遮断ではなく安全な処理を表現。認可はサーバー側の判定として描く。

IDORを最初の完成版としてレビューし、他の教材に展開。進捗はローカル保存。既存教材は置換まで維持する。

画面案: 上部ミッション名、中央2.5D通信図、下部操作・ログ・結果。モバイルでは縦積み。実画面ではなく設計案。
