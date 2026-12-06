BGM音源の配置先です。

使い方：
1. MP3 / OGG / WAV などの音源をこのフォルダに置きます。
2. stories/episode-XX.json の各 scene に bgm プロパティを指定します。
   例: "bgm": "assets/audio/forest.mp3"
3. 無音にしたい場面は "bgm": null を指定します。
4. bgm プロパティ自体を省略すると直前の曲を継続します。

音源ファイルはこのサンプルパッケージには含まれていません。
