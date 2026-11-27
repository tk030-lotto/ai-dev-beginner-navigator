(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function a(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(i){if(i.ep)return;i.ep=!0;const n=a(i);fetch(i.href,n)}})();class Q{plugins=new Map;register(e){if(!e||!e.metadata||!e.metadata.id)throw new Error("Plugin must have a valid metadata.id");const a=e.metadata.id;if(this.plugins.has(a))throw new Error(`Plugin with ID "${a}" is already registered.`);this.plugins.set(a,e)}registerAll(e){for(const a of e)this.register(a)}getById(e){return this.plugins.get(e)}getAll(){return Array.from(this.plugins.values())}getByCategory(e){return this.getAll().filter(a=>a.metadata.category===e)}unregister(e){return this.plugins.delete(e)}clear(){this.plugins.clear()}count(){return this.plugins.size}}const X=[{phrases:["アップしたい","載せたい","公開したい","送りたい","アップロード","あげたい","反映したい"],concepts:["push","deploy","publish","commit","upload"]},{phrases:["消えた","戻したい","取り消したい","やり直したい","消去","消した","復元","元に戻す"],concepts:["restore","revert","reset","undo","recover"]},{phrases:["動かない","落ちる","赤文字","止まった","動かなくなった","バグ","クラッシュ"],concepts:["error","exception","failed","trouble","crash","bug"]},{phrases:["書き方","どう指示する","テンプレ","テンプレート","聞き方","AIへの指示","プロンプト"],concepts:["prompt","instruction","template"]},{phrases:["黒い画面","コマンド","画面","ターミナル","コマンドプロンプト","黒画面"],concepts:["terminal","command","cli","bash","powershell"]},{phrases:["衝突","コンフリクト","混ざった","ぶつかった","競合"],concepts:["conflict","merge","git"]},{phrases:["キー","パスワード","秘密","隠したい","漏洩","公開したくない"],concepts:["env","api-key","secret","token","credentials","security"]},{phrases:["うまくいかない","なんかおかしい","変になった","おかしくなった","よくわからない","意味がわからない","なんか出た"],concepts:["error","debug","trouble","unexpected","unknown"]},{phrases:["真っ白","何も出ない","白い画面","何も表示されない","画面が変","表示されない","映らない","画面が崩れた"],concepts:["blank","render","display","white screen","layout","css","html"]},{phrases:["インストール","入れたい","追加したい","環境構築","準備","セットアップ","使い始め"],concepts:["install","npm","package","setup","environment","node_modules"]},{phrases:["どう書けばいい","サンプルがほしい","例を見たい","書き方を教えて","どう使う","使い方","使い方がわからない"],concepts:["example","template","how to","usage","sample","tutorial"]},{phrases:["ファイルが開かない","見つからない","ファイルがない","パスが違う","場所がわからない","フォルダがない"],concepts:["file not found","path","directory","import","module","require"]},{phrases:["保存できない","変更が反映されない","更新されない","リロードしても変わらない","保存しても変わらない"],concepts:["save","hot reload","refresh","cache","build"]},{phrases:["ローカルで確認したい","プレビューしたい","手元で動かしたい","自分のPCで試したい","localhost"],concepts:["localhost","dev server","preview","npm run dev","local"]},{phrases:["APIが使えない","繋がらない","データが取れない","リクエストが失敗する","通信できない","fetch失敗"],concepts:["api","network","fetch","connection","request","cors","http"]},{phrases:["認証がわからない","ログインを作りたい","ログインできない","サインイン","アカウント","ユーザー管理"],concepts:["auth","authentication","login","jwt","session","password"]},{phrases:["テストを書きたい","テストが落ちる","デバッグしたい","原因がわからない","どこが悪いか調べたい"],concepts:["test","debug","unit test","assertion","vitest","jest"]},{phrases:["ブランチを作りたい","ブランチを切り替えたい","別のブランチ","main に戻したい","ブランチがわからない"],concepts:["branch","checkout","switch","git branch","git checkout"]},{phrases:["プルリクエスト","PR","レビューしてもらいたい","マージしたい","コードを見てもらいたい"],concepts:["pull request","PR","merge","review","github"]},{phrases:["型エラー","TypeScriptエラー","型が合わない","型を付けたい","tsエラー","型定義"],concepts:["typescript","type error","type definition","interface","generic"]},{phrases:["バージョンが合わない","パッケージが古い","依存関係のエラー","npm install に失敗","node_modulesを消したい"],concepts:["dependency","version","npm","package.json","lock file","node_modules"]},{phrases:["データを保存したい","DBを使いたい","データベース","データが消える","永続化したい"],concepts:["database","db","storage","persist","sql","nosql"]},{phrases:["本番に出したい","公開環境","デプロイしたい","リリースしたい","サーバーに上げたい"],concepts:["deploy","production","release","hosting","vercel","netlify","github pages"]},{phrases:["デザインを変えたい","見た目がおかしい","CSSが効かない","スタイルが当たらない","レイアウトが崩れた"],concepts:["css","style","layout","design","class","selector"]},{phrases:["コピペしたら動かない","参考コードが動かない","写したら違うエラーになった","そのまま使えない"],concepts:["copy paste","reference","compatibility","version mismatch"]},{phrases:["止まらない","無限ループ","ぐるぐる回る","処理が終わらない","フリーズした"],concepts:["infinite loop","hang","freeze","performance","async"]},{phrases:["await","async","非同期","Promiseがわからない","データが後から来る","タイミングがずれる"],concepts:["async","await","promise","asynchronous","callback"]},{phrases:["コミットしたい","どこを変えたか確認したい","変更履歴","差分を見たい","gitログ"],concepts:["commit","git log","git diff","history","change log"]},{phrases:["英語のエラーが読めない","エラーの意味がわからない","英語で怒られた","エラー文が長すぎる"],concepts:["error message","english","translate","stack trace","log"]},{phrases:["AIの回答が難しい","AIが言ってることがわからない","AIのコードをどう使う","AIの説明を噛み砕いてほしい"],concepts:["explanation","simplify","ai response","understand","beginner"]}];function ee(t){if(!t||!t.trim())return[];const e=t.toLowerCase().trim(),a=new Set;a.add(e);const s=e.split(/[\s,、。]+/g).filter(i=>i.length>0);for(const i of s)a.add(i);for(const i of X){const n=i.phrases.some(l=>e.includes(l.toLowerCase())||s.includes(l.toLowerCase())),o=i.concepts.some(l=>e.includes(l.toLowerCase())||s.includes(l.toLowerCase()));if(n||o){for(const l of i.phrases)a.add(l.toLowerCase());for(const l of i.concepts)a.add(l.toLowerCase())}}return Array.from(a)}const C={beginnerPhrases:3,name:2,keywords:2,description:1,summary:1};class te{search(e,a){const s=a.keyword?a.keyword.trim():"",i=a.category&&a.category!=="all"?a.category:null;let n=e;if(i&&(n=n.filter(r=>r.metadata.category===i)),!s)return n.map(r=>({plugin:r,score:1,matchDetails:[],matchedBeginnerPhrases:[]}));const o=s.toLowerCase().trim(),l=ee(s),p=[];for(const r of n){const c=[],v=[];let m=0;const f=[];let u=0;for(const y of r.metadata.beginnerPhrases){const P=y.toLowerCase();let H=!1;P===o?(u+=30,H=!0):P.includes(o)||o.includes(P)?(u+=15,H=!0):l.some(U=>P.includes(U)||U.includes(P))&&(u+=C.beginnerPhrases,H=!0),H&&(f.push(y),v.push(y))}f.length>0&&(m+=u,c.push({field:"beginnerPhrases",weight:C.beginnerPhrases,matchedTerms:f}));const g=r.metadata.name.toLowerCase();let h=0;g===o?h+=25:g.includes(o)?h+=12:l.filter(P=>g.includes(P)).length>0&&(h+=C.name),h>0&&(m+=h,c.push({field:"name",weight:C.name,matchedTerms:[r.metadata.name]}));const k=[];let A=0;for(const y of r.metadata.keywords){const P=y.toLowerCase();P===o?(A+=20,k.push(y)):P.includes(o)||o.includes(P)?(A+=10,k.push(y)):l.some(H=>P.includes(H)||H.includes(P))&&(A+=C.keywords,k.push(y))}k.length>0&&(m+=A,c.push({field:"keywords",weight:C.keywords,matchedTerms:k}));const T=r.metadata.description.toLowerCase(),d=l.filter(y=>T.includes(y));if(d.length>0){const y=C.description;m+=y,c.push({field:"description",weight:C.description,matchedTerms:d})}const w=(r.knowledge.summary||"").toLowerCase(),S=l.filter(y=>w.includes(y));if(S.length>0){const y=C.summary;m+=y,c.push({field:"summary",weight:C.summary,matchedTerms:S})}m>0&&p.push({plugin:r,score:m,matchDetails:c,matchedBeginnerPhrases:Array.from(new Set(v))})}return p.sort((r,c)=>c.score-r.score),p}}const ae=[{name:"AI API Key",regex:/\b(sk-[a-zA-Z0-9]{20,}|sk-ant-[a-zA-Z0-9]{20,})\b/g},{name:"GitHub Token",regex:/\b(ghp_[a-zA-Z0-9]{20,}|github_pat_[a-zA-Z0-9_]{30,}|gho_[a-zA-Z0-9]{20,}|ghs_[a-zA-Z0-9]{20,})\b/g},{name:"AWS Key",regex:/\b(AKIA[0-9A-Z]{16}|aws_secret_access_key\s*=\s*[a-zA-Z0-9/+=]{40})\b/g},{name:"Private Key Block",regex:/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g},{name:"Bearer Token / JWT",regex:/\bBearer\s+[a-zA-Z0-9\-._~+/]+=*/gi},{name:"Password / Secret Value",regex:/(["']?\b(?:[a-z0-9_]*[_-])?(?:password|secret|api[_-]?key|access[_-]?token)\b["']?\s*[:=,]\s*["']?)([^"'\s,;]{4,})(["']?)/gi}];function F(t){if(!t)return{sanitizedText:"",hasSecrets:!1,redactedCount:0,detectedTypes:[]};let e=t,a=0;const s=new Set;for(const i of ae)if(i.name==="Password / Secret Value"){const n=e.match(i.regex);n&&n.length>0&&(a+=n.length,s.add(i.name),e=e.replace(i.regex,"$1[REDACTED]$3"))}else{const n=e.match(i.regex);n&&n.length>0&&(a+=n.length,s.add(i.name),e=e.replace(i.regex,"[REDACTED]"))}return{sanitizedText:e,hasSecrets:a>0,redactedCount:a,detectedTypes:Array.from(s)}}function L(t="__storage_test__"){try{return typeof window>"u"||!window.localStorage?!1:(window.localStorage.setItem(t,t),window.localStorage.removeItem(t),!0)}catch{return!1}}function se(t){if(!t||typeof t!="object")return!1;const e=t,a=typeof e.name=="string"?e.name:"",s=typeof e.code=="number"?e.code:-1;return a==="QuotaExceededError"||a==="NS_ERROR_DOM_QUOTA_REACHED"||s===22||s===1014}function z(t,e){typeof window<"u"&&typeof window.dispatchEvent=="function"&&window.dispatchEvent(new CustomEvent("storage-corrupted",{detail:{storageKey:t,label:e}}))}function q(t,e,a,s){if(!L(`${t}_probe`))return{data:e,corrupted:!1};try{const i=window.localStorage.getItem(t);if(!i)return{data:e,corrupted:!1};const n=JSON.parse(i);return s&&!s(n)?(console.error(`Invalid storage data structure for ${a} (${t})`),z(t,a),{data:e,corrupted:!0}):{data:n,corrupted:!1}}catch(i){return console.error(`Failed to parse ${a} from localStorage:`,i),z(t,a),{data:e,corrupted:!0}}}function J(t,e,a){if(!L(`${t}_probe`))return!1;try{return window.localStorage.setItem(t,JSON.stringify(e)),!0}catch(s){return se(s)&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("quota-exceeded")),console.error(`Failed to save ${a} to localStorage:`,s),!1}}const ie=["search","view_plugin","generate_prompt"],ne=500,re="ai_dev_beginner_navigator_history_v1",oe=ie;function V(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.id=="string"&&e.id.trim().length>0&&typeof e.timestamp=="number"&&Number.isFinite(e.timestamp)&&typeof e.type=="string"&&oe.includes(e.type)&&typeof e.payload=="object"&&e.payload!==null&&!Array.isArray(e.payload)}class le{memoryFallback=[];storageKey;maxItems;constructor(e=re,a=ne){this.storageKey=e,this.maxItems=a}save(e){const a=e.slice(0,this.maxItems);L(`${this.storageKey}_probe`)?J(this.storageKey,a,"history logs"):this.memoryFallback=a}getLogs(){return L(`${this.storageKey}_probe`)?q(this.storageKey,[],"history logs",a=>Array.isArray(a)).data.filter(V):[...this.memoryFallback]}addLog(e){const a={id:`log_${Date.now()}_${Math.random().toString(36).substring(2,9)}`,timestamp:Date.now(),type:e.type,payload:e.payload},s=this.getLogs(),i=[a,...s];return this.save(i),a}removeLog(e){const a=this.getLogs(),s=a.filter(i=>i.id!==e);return s.length!==a.length?(this.save(s),!0):!1}clearLogs(){L(`${this.storageKey}_probe`)&&window.localStorage.removeItem(this.storageKey),this.memoryFallback=[]}exportLogs(){const e=this.getLogs();return JSON.stringify({version:"1.0",exportedAt:new Date().toISOString(),count:e.length,logs:e},null,2)}importLogs(e,a="merge"){try{const s=JSON.parse(e),i=typeof s=="object"&&s!==null&&!Array.isArray(s)?s:null,n=Array.isArray(s)?s:i&&Array.isArray(i.logs)?i.logs:[],o=n.filter(V);if(o.length===0&&n.length>0)return{success:!1,importedCount:0,error:"No valid log entries found in JSON"};if(a==="replace")return this.save(o),{success:!0,importedCount:o.length};const l=this.getLogs(),p=new Map;for(const c of l)p.set(c.id,c);for(const c of o)p.set(c.id,c);const r=Array.from(p.values()).sort((c,v)=>v.timestamp-c.timestamp);return this.save(r),{success:!0,importedCount:o.length}}catch(s){return{success:!1,importedCount:0,error:s instanceof Error?s.message:"Invalid JSON format"}}}}const ce="ai_dev_beginner_navigator_favorites_v1";class de{memoryFallback=new Set;storageKey;constructor(e=ce){this.storageKey=e}getAll(){return L(`${this.storageKey}_probe`)?q(this.storageKey,[],"favorites",a=>Array.isArray(a)).data.filter(a=>typeof a=="string"):Array.from(this.memoryFallback)}save(e){L(`${this.storageKey}_probe`)?J(this.storageKey,e,"favorites"):this.memoryFallback=new Set(e)}has(e){return this.getAll().includes(e)}add(e){const a=this.getAll();return a.includes(e)?!1:(a.push(e),this.save(a),!0)}remove(e){const a=this.getAll(),s=a.filter(i=>i!==e);return s.length!==a.length?(this.save(s),!0):!1}toggle(e){return this.has(e)?(this.remove(e),!1):(this.add(e),!0)}clear(){this.save([])}}const pe="ai_dev_beginner_navigator_feedback_v1";class ue{memoryFallback=new Map;storageKey;constructor(e=pe){this.storageKey=e}getAll(){if(L(`${this.storageKey}_probe`))return q(this.storageKey,{},"feedback",s=>typeof s=="object"&&s!==null&&!Array.isArray(s)).data;const e={};return this.memoryFallback.forEach((a,s)=>{e[s]=a}),e}save(e){L(`${this.storageKey}_probe`)?J(this.storageKey,e,"feedback"):(this.memoryFallback.clear(),Object.entries(e).forEach(([a,s])=>{this.memoryFallback.set(a,s)}))}get(e){return this.getAll()[e]||null}rate(e,a){const s=this.getAll(),i={pluginId:e,helpful:a,timestamp:Date.now()};return s[e]=i,this.save(s),i}remove(e){const a=this.getAll();return e in a?(delete a[e],this.save(a),!0):!1}clear(){this.save({})}}const me={metadata:{id:"err-explainer",name:"エラー翻訳・要約ナビ",category:"error",description:"英語のエラーログやスタックトレースから、何が起きているのか・どこを見ればよいのかを整理して解説します。",keywords:["エラー","error","例外","exception","スタックトレース","stack trace","動かない","クラッシュ","TypeError","ReferenceError","SyntaxError"],beginnerPhrases:["赤い文字が出た","エラーって書いてある","動かなくなった","英語がいっぱい","コンソールエラー","Traceback","何が書いてあるかわからない"]},knowledge:{summary:"プログラミングのエラーメッセージは「どこで、何が原因で停止したか」を教えてくれるコンピュータからの手紙です。全文を理解しようとせず、最初と最後に着目するのが解決の第一歩です。",steps:[{step:1,title:"エラーログの一番下（最下行）を確認する",detail:"エラー文（スタックトレース）の多くは、一番下の行に具体的なエラーの種類（TypeError、Cannot read propertyなど）と直接の理由が書かれています。まずは最下行の1〜2行を読みます。"},{step:2,title:"自分が書いたファイル名と行番号を探す",detail:"ログの中に「src/index.ts:42」のように、自分で編集したファイル名と行番号（:の後の数字）が含まれている行を探します。node_modulesなどの外部ライブラリの行は読み飛ばして問題ありません。"},{step:3,title:"直前の変更箇所とエラー行を突き合わせる",detail:"指摘された行番号の前後5行を確認し、スペルミス、カッコの閉じ忘れ、未定義の変数を使っていないかをチェックします。"}],cautions:["エラーメッセージを読まずにコードをあちこち適当に変更しない（問題が複雑化します）。","エラーログをAIに相談する際は、ログ内にAPIキーや個人パスなどの秘密情報が含まれていないか確認する。","外部ライブラリ（node_modules内など）のコードを直接書き換えて修正しようとしない。"]},promptTemplates:[{targetAi:"All",title:"エラー原因と解決策の質問",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript / Node.js",s=t.detail||"（ここにターミナルやコンソールに表示されたエラーメッセージ全文を貼り付けてください）";return`【開発環境】
OS: ${e}
使用言語/フレームワーク: ${a}

【発生しているエラー】
${s}

【相談したいこと】
1. このエラーは何が原因で発生していますか？初心者向けにわかりやすく説明してください。
2. 自分が作成したコードのどこをどのように修正すべきか、具体的なコード例を含めて教えてください。
3. 今後同じエラーを防ぐための注意点があれば教えてください。`}},{targetAi:"Claude",title:"エラー文の詳細解説と段階的トラブルシューティング",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript / JavaScript",s=t.detail||"（エラーログ全文）";return`あなたはプログラミング初学者を支援するエンジニアです。
以下のエラーが発生して困っています。段階を追って原因特定と解決方法を案内してください。

環境: ${e}, ${a}
エラーログ:
\`\`\`
${s}
\`\`\`

回答要件:
- エラー文の中で最も重要な1行を抜き出して日本語訳してください。
- なぜこのエラーが発生したのか、背後にある仕組みを平易に解説してください。
- 修正ステップを番号付きで提示してください。`}}]},ge={metadata:{id:"err-cause-finder",name:"原因切り分けガイド",category:"error",description:"動かない原因がコード・環境・入力のどこにあるかを段階的に切り分け、最短で原因を特定するためのガイドです。",keywords:["切り分け","原因特定","トラブルシューティング","動かない","デバッグ","debug","環境要因","再現手順"],beginnerPhrases:["なんで動かないの","さっきまで動いてた","原因がわからない","突然動かなくなった","どこがおかしいかわからない","急にエラーになった"]},knowledge:{summary:"プログラムが急に動かなくなった場合、原因は「直前に変更したコード」「インストールしたパッケージ」「実行時の設定やデータ」のいずれかにあります。一度にすべてを疑わず、1つずつ確認していきます。",steps:[{step:1,title:"直前に触ったファイルを特定する",detail:"最後に正常に動いていた時点から、どのファイルを編集したかをGitの差分（git diff）またはエディタの変更履歴で確認します。",command:"git status"},{step:2,title:"直前の変更を一時的に戻して試す",detail:"直前に追加・変更したコードをコメントアウトするか一時的に元に戻し、エラーが消えるか確認します。エラーが消えればその変更箇所に原因があります。"},{step:3,title:"再起動とキャッシュクリアを試す",detail:"開発サーバーの再起動、ブラウザの強力再読み込み（Ctrl + F5 / Cmd + Shift + R）、またはnode_modules再生成を試して、環境キャッシュによる一時的な不具合を排除します。"}],cautions:["原因がわからない状態で複数の設定やファイルを同時に変更しない（何が効いたか特定不能になります）。","直前の変更を保存・コミットせずに破棄しない。"]},promptTemplates:[{targetAi:"All",title:"原因切り分け・再現性分析プロンプト",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript / JavaScript",s=t.detail||"（直前の操作、起きたこと、試したことを記載）";return`【開発環境】
OS: ${e}
使用言語/環境: ${a}

【状況】
さっきまで動いていたプログラムが動かなくなりました。
${s}

【相談したいこと】
1. この状況から考えられる原因の候補を、可能性が高い順に3つ挙げてください。
2. どの候補が原因かを特定するための「切り分け手順（試すべき操作）」を具体的に教えてください。
3. 初心者でも安全に検証できるコマンドやログの出し方を提示してください。`}},{targetAi:"Claude",title:"切り分け・再現手順の逐次指導",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript",s=t.detail||"（変更内容や挑價してみたこと）";return`プログラミング初学者です。直前まで動いていたコードが動かなくなりました。

「動かなくなった」状況を一緒に整理して、原因を特定する手順を段階的に案内してください。

環境: ${e} / ${a}

状況:
${s}

【依頼】
1. 原因候補を可能性が高い順に3つ挙げてください。
2. 各候補を安全に検証する具体的なコマンドや操作を教えてください。
3. 原因特定後の修正時に注意すべき副作用はありますか？`}}]},he={metadata:{id:"err-log-cleaner",name:"ログ抜粋・整理ツール",category:"error",description:"ターミナルに流れる何十行ものログから、AIやメンターへの相談に必要な重要箇所だけを安全に抽出・整形します。",keywords:["ログ抽出","ログ整理","スタックトレース抜粋","長文ログ","コンソール出力","エラーログ","ターミナル出力"],beginnerPhrases:["ログが長すぎる","どこをAIに見せればいい？","長文エラー","ターミナルが文字で埋まった","エラーログの整理","エラーが多すぎて読めない"]},knowledge:{summary:"長大なログの9割は正常な進行記録や内部ライブラリの呼び出しです。AIに相談する際は「実行したコマンド」「エラー名（最下行）」「自分が作成したファイルへの言及」の3点に絞ると、的確な回答が得られます。",steps:[{step:1,title:"実行した直前のコマンドを控える",detail:"「どのコマンド（npm run dev、git pushなど）を実行した結果ログが出たのか」を1行目に明記します。"},{step:2,title:"エラー発生の契機となった最下行〜前後10行を抽出する",detail:"ログの一番最後（またはError:と赤字で書かれている箇所）から上下10行程度をコピーします。途中の何百行もの進行ログは省略して構いません。"},{step:3,title:"秘匿情報（パスワード・APIキー）の有無を目視確認する",detail:"環境変数の値やホームディレクトリ名、APIトークンなどが文字列に含まれていないか確認し、あれば伏字（[REDACTED]）にします。"}],cautions:["何千行ものログをそのままAIに貼り付けると、AIが肝心のエラー行を見失い見当違いな回答をする原因になります。","APIキーやDB接続URL（パスワード付き）を絶対にそのまま貼り付けない。","エラーログのコピー範囲は最大50〜100行程度にとどめ、それ以上は要点を自分の言葉でまとめて補足する。"]},promptTemplates:[{targetAi:"All",title:"抜粋エラーログの構造化相談プロンプト",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript / Node.js",s=t.detail||"（ここに抜粋したエラーメッセージの重要部分を貼り付け）";return`【実行環境】
OS: ${e}
言語/ツール: ${a}

【実行したコマンド】
（例: npm run build / npm start など）

【発生したエラーログ（抜粋）】
\`\`\`
${s}
\`\`\`

【依頼事項】
上記ログから、問題の根本原因を特定してください。
また、修正すべきファイルと具体的な修正コードをわかりやすく提示してください。`}},{targetAi:"Claude",title:"ログ読み解きと原因箇所の段階的特定",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"（エラーログ抜粋）";return`あなたは初心者支援のプログラミングコーチです。
以下のエラーログを受け取った初学者が次の一手として何をすべきか、段階的に案内してください。

使用言語: ${e}

ログ抜粋:
\`\`\`
${a}
\`\`\`

【案内してほしいこと】
- ログの中で「最も重要な1行」を特定し、日本語で要約してください。
- 初学者が今すぐ確認すべきファイルと行番号（あれば）を指摘してください。
- 原因を絞り込むための次の確認コマンドを1つだけ提示してください。`}}]},ye={metadata:{id:"err-ai-consultant",name:"エラー相談プロンプト生成",category:"error",description:"エラーの直し方をAIから正確に引き出すために必要な5大要素（目的・環境・コード・エラー・試したこと）を整理します。",keywords:["エラー相談","AIプロンプト","解決策質問","エラー質問文","トラブル相談","デバッグ依頼"],beginnerPhrases:["AIにエラーをどう聞く？","直し方を聞きたい","エラーの質問方法","エラーの聞き方がわからない","AIにエラーを相談したい"]},knowledge:{summary:"AIにエラーを相談する際、「エラーが出ました、直して」だけではAIも推測でしか答えられません。「何を作ろうとしていたか」「自分の書いたコード」「実際のエラー文」の3点をセットで渡すのが確実です。",steps:[{step:1,title:"実現したかったゴール（期待する動作）を書く",detail:"「ボタンを押したらモーダルが開くようにしたかった」「APIからデータを取得して画面に表示したかった」など、本来やりたかった動作を明記します。"},{step:2,title:"関連する自分のコード（30〜50行程度）を添付する",detail:"エラーが発生しているファイルの中で、処理に関連する関数やブロックのコードをバッククォート3つで囲んで貼り付けます。"},{step:3,title:"すでに自分で試したことを添える",detail:"「パッケージを再インストールしたが直らなかった」「コードの○行目を書き換えたが同じエラーが出た」など、試行履歴を共有すると無駄なやり取りを省けます。"}],cautions:["コード全体（何百行も）を丸ごと投げると、AIが文脈を取り違えることがあります。エラー関連部分に絞りましょう。","AIの回答が理解できないときは、そのままコードをコピペせず「このコードの○行目は何をしているのですか？」と追加質問する。"]},promptTemplates:[{targetAi:"All",title:"高精度エラー解決依頼テンプレート",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript",s=t.detail||"（エラーの状況や関連コード）";return`私はプログラミング初学者です。以下の課題を解決したいので助けてください。

【実現したいこと】
（例: ユーザー情報を取得して画面に一覧表示したい）

【開発環境】
OS: ${e}
言語/ライブラリ: ${a}

【関連するコード】
\`\`\`${a.toLowerCase().includes("type")?"typescript":"javascript"}
// エラーが出ている箇所のコードをここに貼り付け
\`\`\`

【発生したエラー内容】
${s}

【お願い】
1. このエラーが起きた根本的な理由を初心者向けに解説してください。
2. 上記コードの具体的な修正後コードを提示してください。
3. なぜその修正で直るのか、初心者にも納得できるよう理屈を教えてください。`}}]},fe={metadata:{id:"err-fix-checker",name:"修正案安全性チェッカー",category:"error",description:"AIが提案したコードを適用する前に、既存機能が壊れないか・不要な削除がないかを点検するためのチェックリストです。",keywords:["修正確認","安全性チェック","コード上書き","差分確認","デグレ防止","副作用","バックアップ"],beginnerPhrases:["AIの言った通りにして大丈夫？","コードを上書きしていい？","AIの修正案が不安","変更を適用する前に確認したい","壊れないか心配"]},knowledge:{summary:"AIが提示する修正コードは、元のファイル全体ではなく「該当部分だけ」を置き換えるつもりで出力されていることが多々あります。丸ごとコピペして上書きすると、他の正常な機能が消えてしまう危険があります。",steps:[{step:1,title:"適用前にGitで現状をコミットするかバックアップをとる",detail:"万が一動かなくなっても元に戻せるよう、Gitコミット（またはファイルの別名保存）をしてから作業を始めます。",command:"git status"},{step:2,title:"既存のインポートや他関数の削除がないか確認する",detail:"AIが提示したコードと既存コードを見比べ、先頭のimport文や、他の場所で使われている関数が省略（// 省略... など）されていないか点検します。"},{step:3,title:"エディタの差分ビュー（Git Diff）で変更箇所だけを確認する",detail:"修正適用後、VS Codeなどの差分機能で緑色（追加）と赤色（削除）の行を確認し、意図しない削除がないかチェックします。"}],cautions:["ファイル全体をAIのコードで盲目的に全選択貼り付け（Ctrl + A → Ctrl + V）しない。","修正後に他の画面や機能が今まで通り動くか必ず手動で確認する。"]},promptTemplates:[{targetAi:"All",title:"修正コードの副作用と差分安全性診断",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"（既存コードとAIの修正案を記載）";return`以下の既存コードに対して、AIから修正案が提示されました。
この修正を適用するにあたって、既存機能への悪影響（副作用）や抜け漏れがないか安全性をレビューしてください。

【対象言語】: ${e}

【コード内容】
${a}

【確認してほしい項目】
1. この修正によって、元のコードが持っていた重要な処理や例外処理が消えていませんか？
2. 初心者が見落としがちな副作用や注意すべき依存関係はありますか？
3. 既存コードを最小限だけ書き換える場合、どの行を何に置き換えるのが最も安全ですか？`}}]},ve={metadata:{id:"err-react-render",name:"Reactレンダリング・Hookエラー解決",category:"error",description:"Rendered fewer hooks than expected や無限再レンダリングのエラーを解消します。",keywords:["React","Hook","useEffect","useState","render","too many re-renders","無限ループ"],beginnerPhrases:["Reactのエラーが消えない","画面が真っ白になった","Too many re-renders","Hookのルール違反"]},knowledge:{summary:"Reactではコンポーネントの実行順序やHook（useState/useEffect）の呼び出し順が厳格に管理されています。条件分岐（if文）の内側でHookを呼んだり、useEffect内で依存配列を指定せずに状態更新を行うとレンダリングエラーが発生します。",steps:[{step:1,title:"Hookの呼び出し位置を確認する",detail:"useStateやuseEffectなどのHookは、コンポーネントの最上位（トップレベル）でのみ呼び出す必要があります。if文やfor文の内側に配置していないか確認してください。"},{step:2,title:"無限再レンダリングの原因を特定する",detail:"「Too many re-renders」が発生している場合、onClick={handleClick()}のように即時実行関数を渡していないか（正しくはonClick={() => handleClick()}）、またはuseEffect内で依存配列なしにsetStateしていないか確認します。"},{step:3,title:"React DevToolsとコンソールエラーのスタックトレースを確認する",detail:"ブラウザの開発者ツール（F12）のConsoleタブで、赤文字で出力されているエラーの先頭行に表示されたコンポーネント名をクリックし、問題のある行にジャンプします。"}],cautions:["エラーを消すために無理やりHookを条件分岐の外へ移動し、値がundefinedのまま使わないように初期値を設定してください。","useEffectの依存配列（第二引数）を空配列[]にしたまま依存している変数を無視すると、古い値（stale closure）が参照され続けるバグになります。"]},promptTemplates:[{targetAi:"ChatGPT",title:"Reactエラーの解消プロンプト",generate:t=>`Reactコンポーネントでエラーが発生して困っています。
以下のエラー内容とコードを確認し、原因と安全な修正コードを教えてください。

【発生している現象・エラー】
${t.detail||"画面が真っ白になり、コンソールにReactエラーが出ています。"}

【お願い】
1. なぜこのエラーが発生したのか、初心者にわかる言葉で説明してください。
2. Hookのルール（呼び出し順序や依存配列）に沿った正しいコードを提示してください。
3. 今後同じエラーを防ぐためのチェックポイントを教えてください。`}]},be={metadata:{id:"err-python-trace",name:"Python Traceback読み解きナビ",category:"error",description:"長いPythonのTraceback（スタックトレース）から本当の原因行を素早く見つけます。",keywords:["Python","Traceback","IndentationError","KeyError","TypeError","SyntaxError"],beginnerPhrases:["Tracebackと出た","Pythonのエラーの読み方がわからない","インデントエラー","KeyErrorが出た"]},knowledge:{summary:"Pythonのエラー（Traceback）は、下に行けば行くほど「実際にクラッシュした現場」に近くなります。一番最後の行にエラーの種類（NameError, TypeErrorなど）と理由が書かれており、その直前にある「自分の書いたスクリプトの行番号」が修正対象です。",steps:[{step:1,title:"Tracebackの最下行を確認する",detail:'画面に出力された長いエラーメッセージの「一番下」を見ます。例: `KeyError: "user"` や `TypeError: unsupported operand type(s)` がエラーの原因そのものです。'},{step:2,title:"自分が作成したファイルの行番号を逆順に探す",detail:'最下行から上に向かって目を通し、`File "app.py", line 42, in <module>` のように自分が書いたファイル名と行番号が書かれている箇所を特定します（ライブラリ内の行番号は通常無視して構いません）。'},{step:3,title:"該当行の変数の中身と型を確認する",detail:"指定された行番号のコードで、Noneや未定義の変数、辞書に存在しないキーを参照していないかを確認します。直前に `print(repr(variable))` を入れて実行すると中身を確認できます。"}],cautions:["IndentationError（インデント不正）の場合は、スペースとタブが混在している可能性があります。VSCode等のエディタ設定で「タブをスペースに変換」を有効にしてください。","ライブラリ（site-packages）のコードを直接書き換えて修正しようとしないでください。"]},promptTemplates:[{targetAi:"Claude",title:"Python Traceback解析プロンプト",generate:t=>`Pythonスクリプトの実行時に以下のTracebackエラーが発生しました。
エラーの原因箇所と、安全な修正方法を段階的に教えてください。

【エラー内容（Traceback）】
${t.detail||"Pythonコードを実行したところ、Tracebackエラーが出力されました。"}

【回答時の希望】
1. 一番下の行に示されたエラーの意味を初心者にわかりやすく解説してください。
2. 自分が修正すべきファイルと行番号を特定してください。
3. なぜそのエラーが起きたのか、変数の型や状態の観点から原因を説明してください。
4. 修正済みの完全なコードスニペットを提示してください。`}]},Ae={metadata:{id:"ai-prompt-creator",name:"開発用プロンプト作成ナビ",category:"ai",description:"AIにプログラミングの質問やコード生成を依頼する際、的確な回答を引き出すためのプロンプト設計をサポートします。",keywords:["プロンプト","prompt","AI指示","ChatGPT","Claude","Gemini","質問のコツ","コード生成","指示文","エンジニアリング"],beginnerPhrases:["AIにどう頼めばいい？","プロンプトの書き方","指示が伝わらない","思ったのと違うコードが出る","AIの返事が的外れ","何て聞けばいいかわからない","質問文の作り方"]},knowledge:{summary:"AIは文脈（Context）が不足していると、一般的な推測で回答してしまいます。「役割」「前提条件（OSや言語）」「目的」「制約」の4点を整理して伝えることで、精度が劇的に向上します。",steps:[{step:1,title:"前提条件（OS・言語・バージョン）を明記する",detail:"同じJavaScriptでもブラウザなのかNode.jsなのか、どのフレームワークを使っているかで正解が異なります。まず環境を1行で伝えます。"},{step:2,title:"「やりたいこと（Goal）」と「現在の問題」を分ける",detail:"「動かない」だけではなく、「期待していた動作」と「実際に起きた現象（エラーや無反応）」を分けて伝えます。"},{step:3,title:"出力形式や制約条件を指定する",detail:"「初心者向けにステップ解説してください」「変更が必要なファイルとコード差分だけを提示してください」など、欲しい形式を指定します。"}],cautions:["「アプリを丸ごと作って」と一度に大量の要件を指示しない（小さく1機能ずつ依頼する）。","生成されたコードの意味を全く理解しないまま、コピペだけで作業を進めない。","APIキーや本番データベースのパスワードなどの秘密情報をプロンプトに貼り付けない。"]},promptTemplates:[{targetAi:"All",title:"標準・開発依頼プロンプト（汎用）",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript / Node.js",s=t.detail||"（実現したい機能や修正したい挙動を記載）";return`あなたは経験豊富なシニアソフトウェアエンジニアです。
プログラミング初心者の私をサポートしてください。

【実行環境】
- OS: ${e}
- 言語/フレームワーク: ${a}

【実現したいこと・目標】
${s}

【回答時の制約・希望】
1. 初心者にも理解できるよう、専門用語には平易な解説を添えてください。
2. 修正すべきファイルパスと、該当するコード差分（または完成コード）を提示してください。
3. コードを動かすための実行コマンドやテスト手順も合わせて教えてください。`}},{targetAi:"ChatGPT",title:"ステップバイステップ実装プロンプト",generate:t=>{const e=t.os||"Windows",a=t.language||"TypeScript",s=t.detail||"（機能概要）";return`以下の機能を段階的に実装したいです。一気に大量のコードを書くのではなく、ステップごとに解説してください。

【環境】${e} / ${a}
【作成したい機能】
${s}

まずは「全体の設計方針」と「ステップ1で行うこと」だけを提示してください。私が確認した後に次のステップへ進みます。`}}]},ke={metadata:{id:"ai-instruction-check",name:"指示文抜け漏れ診断",category:"ai",description:"AIに意図したコードを出力させるために、プロンプトに前提・入出力・制約・禁止事項が揃っているか診断します。",keywords:["指示文診断","プロンプト改善","曖昧さ解消","伝わらない","プロンプト作成","精度向上"],beginnerPhrases:["伝わらない","AIが意図と違うコードを出す","思い通りに動かない","指示が伝わらない","AIが勘違いする","指示文の書き方がわからない"]},knowledge:{summary:"AIが意図と違うコードを出す最大の原因は、「暗黙の前提（使っているライブラリやバージョン、既存のデータ構造など）」がプロンプトから抜けていることです。言葉で補ってあげるだけで精度が劇的に改善します。",steps:[{step:1,title:"技術スタックとバージョンを明記する",detail:"単に「JavaScriptで書いて」ではなく、「Node.js v20、TypeScript 5、ESModules形式」のように環境を指定します。"},{step:2,title:"入力例と期待する出力例（入出力ペア）を1つ添える",detail:"「こういう引数を渡したら、こういう形式のオブジェクトが返ってきてほしい」という具体例を1セット書くと誤解を防げます。"},{step:3,title:"「やってはいけないこと（禁止事項）」を伝える",detail:"「外部ライブラリを新しくインストールしないで」「既存の関数名は変えないで」といった制約条件を箇条書きで指示します。"}],cautions:["「いい感じに作って」「よしなに直して」といった主観的な表現を使わない。","一度に複数の機能をまとめて頼まない（1プロンプト1機能が基本です）。"]},promptTemplates:[{targetAi:"All",title:"指示文リファクタリング・抜け漏れチェック",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"（AIに送ろうとしている指示文の下書き）";return`私はプログラミング初学者です。AIに開発の作業依頼（プロンプト）を送ろうとしていますが、意図通りの回答が得られるか不安です。

【対象言語・環境】: ${e}

【作成したプロンプト案】:
"""
${a}
"""

【依頼事項】
1. この指示文でAIが誤解しそうな点や、前提条件の抜け漏れを指摘してください。
2. AIが迷わず正確なコードを一発で出力できるように、プロンプトを洗練・清書した改善案を提示してください。`}}]},we={metadata:{id:"ai-task-delegation",name:"AI作業依頼分割ガイド",category:"ai",description:"大きな開発課題を小さなステップ（型・データ構造→計算ロジック→UI表示→イベント）に分解してAIへ依頼する方法を解説します。",keywords:["タスク分割","作業依頼","段階的開発","プロンプト分割","スコープ設計","スモールステップ"],beginnerPhrases:["一気に頼みすぎて失敗した","小分けにして頼みたい","タスクの分け方","AIにどこから頼めばいい？","依頼が大きすぎる","全部作ってと頼んだら動かない"]},knowledge:{summary:"「Todoアプリを作って」と頼むと、AIは何百行もの不完全なコードを出力しがちです。開発を「1. データの型定義」「2. データの追加・削除関数」「3. 画面のHTML/CSS」「4. ボタンのクリック処理」と4分割して依頼するのが成功の鉄則です。",steps:[{step:1,title:"ステップ1: データの型（構造）だけを定義してもらう",detail:"まずは「Todoアイテムを表すTypeScriptの型（interface）を書いてください」と頼み、合意します。"},{step:2,title:"ステップ2: 画面を持たない純粋なロジック関数を作ってもらう",detail:"「その型を使って、アイテムを配列に追加する関数と削除する関数を作ってください」と頼み、単体で動作確認します。"},{step:3,title:"ステップ3: UIの見た目とイベント接続を段階的に追加する",detail:"最後に「作成した関数を呼び出すボタンと入力欄のHTML/CSSを作ってください」と依頼します。"}],cautions:["1回の指示で100行を超えるような巨大なコード生成を求めない。","前のステップが確実に動くことを確認してから、次のステップの依頼に進むこと。"]},promptTemplates:[{targetAi:"All",title:"機能開発のステップ分解（タスクブレイクダウン）依頼",generate:t=>{const e=t.language||"TypeScript / React";return`プログラミング初学者です。以下の機能を作りたいと考えていますが、一度に依頼すると失敗しやすいため、スモールステップに分割したいです。

【作りたい機能】
${t.detail||"（作りたいアプリや機能の概要）"}

【使用言語・環境】
${e}

【お願いしたいこと】
1. この機能を完成させるための作業を、4〜6個の小さなステップ（型定義・ロジック・UI・結合等）に分割してください。
2. それぞれのステップで「AIにどう依頼すべきか」のプロンプトの例をステップごとに提示してください。
3. まず第1ステップとして着手すべきプロンプトを教えてください。`}}]},Se={metadata:{id:"ai-response-organizer",name:"回答整理・要点抽出",category:"ai",description:"AIからの長文解説や複雑な回答から、結論・修正対象ファイル・具体的なアクションだけを抜き出して整理します。",keywords:["回答整理","要点抽出","長文要約","回答が長い","アクション化","専門用語解説"],beginnerPhrases:["AIの回答が長くて難しい","結局何すればいい？","回答の整理","AIの返事が長い","要約してほしい","専門用語が多くてわからない"]},knowledge:{summary:"AIは丁寧すぎるあまり、背景や理論、代替案まで一度に語ることがあります。迷ったときは「長文を読み込もうとせず、AI自身に箇条書きで3行に要約させる」のが最も手軽で効果的です。",steps:[{step:1,title:"「結論と今すぐやるべきこと」だけを尋ね直す",detail:"AIの回答を受けて、「詳しくありがとうございます。初学者なので、結論として今すぐ修正すべき箇所を3行の箇条書きで教えてください」と返信します。"},{step:2,title:"「修正するファイル名」と「書き換える行」を指定させる",detail:"「具体的にどのファイルの何行目をどう変えればよいですか？」と追加質問し、アクションを物理的なファイル単位に絞り込みます。"},{step:3,title:"登場した不明な用語を1つずつ単語単位で聞く",detail:'「回答の中の"非同期処理"とは、中学生でもわかる言葉で言うとどういう意味ですか？」と噛み砕いてもらいます。'}],cautions:["理解できていない長文コードを、勘でコピペして実行しない。","AIの回答内に複数の選択肢（方法A・方法B・方法C）がある場合、まずは「最も簡単で標準的な1つ」を選んでもらうこと。"]},promptTemplates:[{targetAi:"All",title:"AI回答の超要約・アクション抽出プロンプト",generate:t=>`先ほどAIから以下の回答を受け取りましたが、文章が長くて専門用語が多く、何から手をつければよいかわかりません。
初学者向けに情報を整理してください。

【AIの回答内容】:
"""
${t.detail||"（AIから返ってきた長文の回答テキスト）"}
"""

【整理してほしい形式】
1. 【結論（1行）】: 結局何が原因・ポイントなのか？
2. 【今すぐやる作業手順（箇条書き最大3ステップ）】: どのファイルをどう直すか？
3. 【専門用語の解説】: この回答に出てくる重要用語を初心者向けに1行ずつ解説`}]},Pe={metadata:{id:"ai-todo-extractor",name:"次のアクション抽出",category:"ai",description:"AIとの対話内容や仕様書から、次に自分が実行すべき具体的な作業（Todoチェックリスト）を自動抽出します。",keywords:["Todo抽出","タスク化","アクションリスト","作業計画","次にやること","チェックリスト"],beginnerPhrases:["次に何をすればいい？","TODOの整理","やるべきことリスト","タスク化したい","次の一歩","作業手順に落とし込みたい"]},knowledge:{summary:"プログラミングで迷子になる最大の原因は「今、目の前の1手」が決まっていないことです。大きな目標ではなく「次に触るファイルと1行の作業」をチェックボックス形式で書き出すことで、迷わず進められます。",steps:[{step:1,title:"作業完了の「定義（ゴール）」を1つ決める",detail:"「画面にボタンが表示されたら完了」「テストがパスしたら完了」など、検証可能な小さな完了条件を設定します。"},{step:2,title:"1タスクあたり10〜15分で終わる粒度に細分化する",detail:"「APIを作る」ではなく、「1. 型を定義する」「2. 偽データ（モック）を返す関数を書く」という粒度に分割します。"},{step:3,title:"チェックボックス（- [ ]）で管理する",detail:"終わったらチェックを入れ、進捗を可視化することで達成感と安心感を得ながら作業できます。"}],cautions:["チェックリストの項目数を一度に10個以上に増やしすぎない（まずは3〜5個に絞る）。","1つのTodoが終わる前に別のTodoに手を出さない。"]},promptTemplates:[{targetAi:"All",title:"対話履歴からのTodoチェックリスト生成",generate:t=>`私はプログラミング初学者です。以下の内容を踏まえて、次に私が手元で実行すべき具体的な作業をTodoリストに落とし込んでください。

【現在の開発内容・会話状況】:
${t.detail||"（これまでの会話の要点や、やりたいことの概要）"}

【出力フォーマット】
- [ ] 1. 【ファイル名】具体的な作業内容（例: src/types.ts に User型を追加）
- [ ] 2. 【ファイル名】具体的な作業内容
- [ ] 3. 【動作確認】どのようなコマンドや操作で動いたか確認するか

※初心者が迷わないよう、各タスクを15分以内で完了できる最小単位で提示してください。`}]},Te={metadata:{id:"ai-answer-compare",name:"AI回答比較・検証",category:"ai",description:"ChatGPT、Claude、Geminiなど異なるAIから得られた複数の回答を並べ、それぞれのメリット・デメリットや安全性を比較検証します。",keywords:["回答比較","セカンドオピニオン","AI比較","マルチAI","答えが違う","妥当性検証"],beginnerPhrases:["別のAIにも聞きたい","どっちの答えが正しい？","AIで答えが違う","比較したい","セカンドオピニオン","ChatGPTとClaudeの回答が違う"]},knowledge:{summary:"AIによって得意なアプローチが異なります。あるAIは「最短・1行コード」を好み、別のAIは「安全で丁寧なエラーハンドリング付きコード」を出力することがあります。初心者は「行数の短さ」ではなく「読みやすさとエラー耐性」を基準に選ぶのが安全です。",steps:[{step:1,title:"比較基準を明確にする（保守性・安全性・シンプルさ）",detail:"「初心者が後から読んで理解できるか」「想定外の入力で壊れないか」を基準にします。黒魔術的なトリッキーな1行コードは避けましょう。"},{step:2,title:"共通点と相違点を洗い出す",detail:"両方のAIが共通して使っているライブラリや関数は信頼性が高く、異なっている部分は設計思想の違いです。"},{step:3,title:"AI自身に相手の回答をレビューさせる",detail:"「別のAIから以下の提案を受けましたが、あなたの提案と比べてどのようなメリット・リスクがありますか？」と尋ねるのが非常に有効です。"}],cautions:["異なるAIの回答コードを半々に混ぜてツギハギにしない（変数の重複や型の不整合でバグになります）。","動いたからといって、理由を理解しないまま複雑なコードを採用しないこと。"]},promptTemplates:[{targetAi:"All",title:"2つのAI回答の比較レビュー依頼",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"（回答案Aと回答案Bを貼り付け）";return`同じプログラミングの課題に対して、2つの異なる解決案（AI Aの回答とAI Bの回答）を受け取りました。
初学者にとってどちらを採用するのが適切か、比較レビューをお願いします。

【使用環境】: ${e}

【回答案の比較内容】:
${a}

【評価してほしい観点】
1. 【シンプルさ】: 初心者にとって理解しやすく、後から修正しやすいのはどちらですか？
2. 【安全性・エラー耐性】: 想定外の状況でエラーになりにくいのはどちらですか？
3. 【結論と推奨】: 総合的に見て、どちらを採用すべきですか？その理由も教えてください。`}}]},Ie={metadata:{id:"ai-diff-analyzer",name:"コード差分確認ナビ",category:"ai",description:"AIが提示した変更コードと元コードの差分（どこが追加され、どこが削除されたか）を明確にし、変更理由を理解するためのナビゲーションです。",keywords:["差分確認","diff","コード変更点","変更箇所の特定","どこが変わった","Unified Diff"],beginnerPhrases:["どこが変わったかわからない","変更点だけ知りたい","差分の見方","Diffの読み方","コードの比較","何行目を直せばいい？"]},knowledge:{summary:"プログラミングにおける差分（Diff）は、「-（赤色）」が削除された行、「+（緑色）」が新しく追加された行を表します。AIにコード全体を再出力させるのではなく、「差分形式（Diff形式）」で出してもらうと変更箇所が一目でわかります。",steps:[{step:1,title:"差分記号の基本を覚える",detail:"行頭の「- 」は古いコード（削除）、「+ 」は新しいコード（追加）、「  （空白）」は変更されていない前後の行（目印）を表します。"},{step:2,title:"エディタの差分比較（VS Codeなど）を活用する",detail:"VS Codeではファイルを右クリックして「比較対象の選択」→比較したいファイルで「選択項目と比較」を選ぶと、左右に並べて変更点を確認できます。"},{step:3,title:"AIに変更箇所のみをDiff形式で出させる",detail:"「修正前と修正後の差分だけを Unified Diff 形式（+と-）で提示してください」とプロンプトで指示します。"}],cautions:["差分の記号「+」や「-」をそのままプログラムファイルにコピペしない（文法エラーになります）。","前後の行（コンテキスト行）をよく確認し、同じような関数や変数の別箇所と間違えて貼り付けないこと。"]},promptTemplates:[{targetAi:"All",title:"変更点（Diff）と変更理由の明示依頼",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"（変更前のコードと変更後のコード）";return`初学者なので、コードのどこがどのように変わったかを正確に把握したいです。

【対象言語】: ${e}

【対象コード】:
${a}

【お願いしたいこと】
1. 修正前と修正後の「差分（追加行と削除行）」だけをわかりやすく箇条書きで示してください。
2. なぜその行を追加・変更する必要があったのか、変更理由を1行ずつ初心者向けに解説してください。
3. 変更を適用する際の注意点（周りのコードへの影響など）があれば教えてください。`}}]},Ee={metadata:{id:"ai-input-sanitizer",name:"送信前情報サニタイザー",category:"ai",description:"プロンプトやコードをAIへ送信する前に、APIキー、トークン、DBパスワード、個人名などの秘匿情報が含まれていないかチェック・マスキングします。",keywords:["サニタイズ","秘匿情報","APIキー漏洩","パスワード保護","マスキング","個人情報保護","セキュリティ"],beginnerPhrases:["パスワードやキーをAIに送って大丈夫？","秘密情報消したい","APIキー送っちゃった","マスキング","個人情報を隠す","機密チェック"]},knowledge:{summary:"OpenAIやAnthropic等のWebインターフェースに入力した内容は、設定によってはAIの学習データとして使われる可能性があります。一度送信したキーは外部へ漏洩したとみなされるため、必ず伏字（例: YOUR_API_KEY や [REDACTED]）に置き換えてから送信します。",steps:[{step:1,title:"代表的な秘密情報のパターンを知る",detail:"「sk-」で始まるOpenAIキー、「ghp_」で始まるGitHubトークン、「postgres://user:password@...」のようなDB接続URL、.envファイルの内容などは絶対に送信してはいけません。"},{step:2,title:"ダミー値に置換する",detail:"実際のキーを「sk-abcdef123456...」ではなく「your_openai_api_key_here」などの明らかなダミー文字列に手動で書き換えます。"},{step:3,title:"万が一送信してしまった場合の対処",detail:"もし本物のAPIキーをAIに送信してしまった場合は、速やかに該当サービス（OpenAIやGitHub等）の管理画面からキーを失効（Revoke/Delete）させ、再発行します。"}],cautions:["「あとで消せばいい」は通用しません。送信ボタンを押した瞬間に外部サーバーへ届きます。","社内プロジェクトの顧客データや個人を特定できる氏名・電話番号・メールアドレスも必ず伏字にすること。"]},promptTemplates:[{targetAi:"All",title:"ダミー値を用いた安全な実装相談テンプレート",generate:t=>{const e=t.language||"TypeScript / Node.js",a=t.detail||"（API呼び出しや認証周りのコード）";return`【開発環境】
言語/環境: ${e}

【相談の前提】
※セキュリティ保護のため、APIキーや接続パスワードはすべてダミー値（例: "DUMMY_KEY"）に置き換えています。

【実装したい内容・コード】
${a}

【相談したいこと】
1. 上記コードにおいて、環境変数を安全に読み込んでAPIクライアントを初期化する正しい書き方を教えてください。
2. キーがフロントエンド（ブラウザ）に露出しないようにするための設計上の注意点を教えてください。`}}]},Ce={metadata:{id:"ai-pre-check",name:"実行前セーフティチェック",category:"ai",description:"AIが生成したコードやスクリプトを実行する前に、ファイル消去・無限ループ・意図しない上書きなどのリスクがないか点検します。",keywords:["事前チェック","セーフティ","実行前確認","危険回避","コード点検","暴走防止"],beginnerPhrases:["このコード動かして壊れない？","実行前の確認","PC壊れない？","実行して大丈夫？","動かすのが怖い","危険なスクリプトの見分け方"]},knowledge:{summary:"初心者が最も警戒すべきは「ファイルの一括削除（rm -rf / fs.rmSync）」「条件のない無限ループ（while (true)）」「管理者権限（sudo / 管理者として実行）の要求」です。これらを含まないか確認してから実行します。",steps:[{step:1,title:"ファイル操作命令（削除・上書き）の有無を確認する",detail:"コード内に unlink, rm, remove, drop, delete, truncate などの単語がないか検索し、大切なファイルを消去する記述がないか点検します。"},{step:2,title:"ループ処理の終了条件を確認する",detail:"while や for ループがある場合、カウント変数が正しく増加・減少しているか、break条件が確実に成立するかを確認します。"},{step:3,title:"テスト用の別フォルダで試す",detail:"不安なファイル操作スクリプトは、本番のプロジェクトではなく、デスクトップに作った空の「test_folder」などでダミーファイルを作って実行テストします。"}],cautions:["AIが「管理者権限で実行してください」と言ってきた場合、原則として一旦停止し、なぜ管理者権限が必要なのか別のAIやWebで再確認する。","WebスクレイピングやAPI呼び出しループで、ウェイト（sleep）が入っていないコードを実行するとアクセス遮断（BAN）される恐れがあります。"]},promptTemplates:[{targetAi:"All",title:"スクリプト実行前の危険性・副作用レビュー依頼",generate:t=>{const e=t.os||"Windows",a=t.language||"Node.js / Python",s=t.detail||"（実行しようとしているコードやコマンド）";return`初学者です。以下のコードを自分のローカルPC（${e}）上で実行しようとしていますが、思わぬ事故や副作用がないか心配です。

【環境】: OS: ${e}, 言語: ${a}

【実行予定のコード】:
\`\`\`
${s}
\`\`\`

【確認してほしい項目】
1. このコードを実行すると、PC内のファイルが削除・変更される可能性はありますか？
2. 無限ループでPCがフリーズしたり、外部へ大量のリクエストを送ってしまうリスクはありますか？
3. 初心者が安全に実行するためのテスト手順（ドライランやサンドボックス確認方法）を教えてください。`}}]},$e={metadata:{id:"ai-post-check",name:"生成コード動作検証ガイド",category:"ai",description:"AIが書いたコードが本当に仕様通り正しく動いているか、正常データ・異常データ・境界値のテストパターンを用いて検証します。",keywords:["動作検証","テスト手法","エッジケース","境界値テスト","コンソール確認","デバッグ確認","単体テスト"],beginnerPhrases:["ちゃんと動いてるか確認したい","テストのやり方","動いたけど合ってる？","検証方法","動作確認のコツ","本当にこれで大丈夫？"]},knowledge:{summary:"「たまたま1つの入力で動いた」だけでは、想定外の入力（空文字、マイナス値、存在しないIDなど）でエラー落ちすることがあります。テストは「正常値」「空や0」「あり得ない値」の3パターンを試すのが基本です。",steps:[{step:1,title:"パターン1: 最も標準的な正常値（ハッピーパス）を試す",detail:"想定通りの一般的な入力値を与えて、期待される出力が返るか確認します。"},{step:2,title:"パターン2: 境界値・空データ（エッジケース）を試す",detail:'空文字列（""）、配列が0件（[]）、null、undefined、0、マイナス値などを渡してもプログラムが落ちずに処理できるか確認します。'},{step:3,title:"パターン3: 明らかな不正データ（エラー処理）を試す",detail:"数字を期待しているところに文字を渡すなど、不正な値を渡したときに適切なエラーメッセージやfallbackが働くか確認します。"}],cautions:["コンソールログ（console.log）で動作確認した後は、不要なログ文を消すかコメントアウトすること。","UI画面の確認だけでなく、ブラウザの開発者ツール（F12）のコンソールに赤いエラーが出ていないかも必ず見る。"]},promptTemplates:[{targetAi:"All",title:"動作検証用テストケース作成依頼",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"（実装した関数やコード）";return`以下のコードを実装しました。一応動いていますが、潜在的なバグや想定外のケースがないか検証したいです。

【対象言語】: ${e}

【実装したコード】:
\`\`\`
${a}
\`\`\`

【依頼事項】
1. このコードを確実に検証するための「テストパターン（正常値・境界値・異常値）」を3〜5個具体的に提示してください。
2. 初心者が手元の環境（Node.jsやブラウザのコンソールなど）で手軽に実行できるテスト用コード（実行例と期待される出力結果）を作成してください。`}}]},Ge={metadata:{id:"ai-code-review-request",name:"AIコードレビュー依頼ナビ",category:"ai",description:"AIに安全で的確なコードレビューを依頼するためのプロンプトを作成します。",keywords:["レビュー","コードレビュー","品質","バグ検査","セキュリティ","PRレビュー"],beginnerPhrases:["コードをチェックしてほしい","AIにレビューしてもらうプロンプト","バグがないか見てもらいたい","レビュー依頼の書き方"]},knowledge:{summary:"AIに単に「レビューして」とだけ伝えると、表面的な書き換え提案や余計なリファクタリングが返ってきがちです。「バグ」「セキュリティ脆弱性」「可読性」「動作前提」の4つの観点を指定し、現行仕様を変えない範囲で指摘してもらうのがコツです。",steps:[{step:1,title:"レビュー対象の目的と実行環境を明確にする",detail:"何をするコードなのか（機能概要）と、言語バージョン（Node.js 20, Python 3.11等）を明記します。"},{step:2,title:"レビュー観点を3〜4項目に限定する",detail:"「潜在的なバグ・エッジケース」「セキュリティ問題（インジェクションや秘密情報漏洩）」「初心者が気付かない落とし穴」に対象を絞ることで、高品質な指摘を引き出せます。"},{step:3,title:"既存の正常な仕様を壊さないよう制約を付与する",detail:"「不要なリファクタリングや大幅なアーキテクチャ変更は行わず、最小限の修正案を提示してください」と制約を加えます。"}],cautions:["本番環境のデータベース接続情報やAPIキー、個人情報が含まれたコードをそのままAIに送らないでください。","AIの指摘がすべて正しいとは限らないため、提案された修正箇所が要件を満たしているか自身で確認してください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"総合コードレビュー依頼",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"作成した機能のコードにバグや問題がないかチェックしてください。";return`以下の${e}コードについて、シニアエンジニアの視点でコードレビューをお願いします。

【コード概要と目的】
${a}

【レビュー観点】
1. 潜在的なバグ（例外処理の漏れ、null/undefined参照、エッジケース）
2. セキュリティ上の懸念点（入力サニタイズ不足、秘密情報の露出）
3. パフォーマンスおよび可読性の改善点

【注意点】
- 動いている正常な仕様を壊すような大幅な書き換えは行わず、修正が必要な箇所のみピンポイントで提示してください。
- 改善案コードには、修正前後の理由を簡潔に併記してください。`}}]},Le={metadata:{id:"ai-refactor-guide",name:"安全リファクタリング指示ガイド",category:"ai",description:"コードの動きを変えずに、読みやすく保守しやすい形へ安全に整理する指示を出します。",keywords:["リファクタリング","コード整理","可読性","関数分割","保守性","DRY"],beginnerPhrases:["コードがごちゃごちゃしてきた","綺麗に整理したい","関数を分割したい","リファクタリングの指示の出し方"]},knowledge:{summary:"リファクタリングとは「外部から見た振る舞いを変えずに、内部の構造を改善すること」です。AIに指示するときは「単体テストや入力・出力の仕様を一切変更しないこと」を厳守させ、1ステップずつ確認しながら進めます。",steps:[{step:1,title:"リファクタリングのスコープ（対象範囲）を1つの関数・モジュールに限定する",detail:"プロジェクト全体を一気に整えようとせず、行数が多すぎる特定の関数や、同じ処理が重複している箇所に対象を絞ります。"},{step:2,title:"既存の入出力仕様とテストケースをAIに伝える",detail:"「この関数は入力Aに対して出力Bを返す動作が期待されています。この結果が変わらないようにしてください」と伝えます。"},{step:3,title:"差分（Diff）形式で変更箇所を提示してもらう",detail:"変更前後の行数がわかるDiff形式で出してもらうことで、不要な変更が混入していないかを初心者でも容易に確認できます。"}],cautions:["テストコードや動作確認手段がない状態で大きなリファクタリングを行うと、どこで壊れたかが特定できなくなります。","新しい機能の追加とリファクタリングを同時に行わないでください。必ず別々のコミットに分けます。"]},promptTemplates:[{targetAi:"Claude",title:"安全なリファクタリング指示",generate:t=>`以下のコードのリファクタリングを行いたいと考えています。
外部からの動作仕様（入力と出力の結果）を100%維持したまま、保守性と可読性を向上させてください。

【整理したいコードと現状の課題】
${t.detail||"肥大化した関数の可読性を向上させたいです。"}

【守るべき厳守ルール】
1. 関数のシグネチャ（引数と返り値の型・形式）および動作仕様は一切変更しないでください。
2. マジックナンバーの定数化、意味のある名前への命名変更、責務に応じた小さなヘルパー関数への分割を行ってください。
3. 変更箇所の理由をステップごとに簡潔に解説してください。`}]},He={metadata:{id:"ai-debug-pair",name:"AIペアデバッグ対話ナビ",category:"ai",description:"AIと対話形式で仮説検証を進め、原因を特定・解消するデバッグプロンプトです。",keywords:["デバッグ","ペアプロ","対話","仮説検証","切り分け","トラブルシュート"],beginnerPhrases:["一緒にバグを探してほしい","AIとペアプロしたい","原因の仮説を立ててほしい","デバッグの進め方がわからない"]},knowledge:{summary:"デバッグは「推測してコードを闇雲に変える」のではなく、「仮説を立ててログで事実を確認する」プロセスです。AIをペアプロ相手に見立て、候補となる原因の仮説を列挙してもらい、1つずつ検証用の確認コードを埋め込んで確認するのが最短ルートです。",steps:[{step:1,title:"「期待する挙動」と「実際の挙動」の差を言語化する",detail:"「ボタンを押したらモーダルが開くはずが、何も起きない」「期待値は10だが0が返ってくる」のように差異を明確にします。"},{step:2,title:"AIに可能性の高い仮説を上位3つ挙げてもらう",detail:"コード全体を投げ直す前に、「何が起きていると考えられるか」の仮説を3点挙げさせます。"},{step:3,title:"仮説検証用のconsole.logやブレークポイントを配置する",detail:"AIから提示された確認用ログを挿入し、どの段階で想定と異なる値になっているかを特定します。"}],cautions:["原因が特定できていない段階でコードを書き換えると、別のバグを誘発して状況が悪化します。","「動いたからOK」とせず、なぜ直ったのかをAIに確認して理解を残してください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"仮説検証型ペアデバッグ開始プロンプト",generate:t=>`現在バグに直面しており、あなたとペアプログラミング形式で原因の切り分けを行いたいと考えています。
コードをいきなり書き換えるのではなく、まずは仮説検証から進めてください。

【直面している問題】
${t.detail||"プログラムが意図通りに動作せず困っています。"}

【進め方の指示】
1. この問題を引き起こしている可能性が高い「原因の仮説」を3つ挙げてください。
2. それぞれの仮説を検証するために、コードのどこにどのようなログ（console.logやprint）を仕込むべきか具体的に示してください。
3. 私がそのログ結果を返答するまで、修正コードの全体提示は行わないでください。`}]},Re={metadata:{id:"cmd-explainer",name:"コマンド解説ナビ",category:"git",description:"AIが提示したターミナルコマンド（Gitやnpmなど）を単語ごとに分解し、何を実行しようとしているのかを平易に解説します。",keywords:["コマンド解説","ターミナル","CLI","黒い画面","コマンドの意味","オプション解説","引数"],beginnerPhrases:["この黒い画面のコマンド何？","意味を知りたい","ターミナルコマンド","コマンドの意味","黒い画面が怖い","コマンドを実行するのが不安"]},knowledge:{summary:"コマンドは基本的に「【誰が（コマンド名）】【どのように（オプション）】【何を（対象・引数）】」という英語の文と同じ構造をしています。分解して読むと怖くなくなります。",steps:[{step:1,title:"先頭の単語（本体プログラム名）を見る",detail:"git、npm、npx、node、cd、mkdir など、先頭の1単語が「どのツールを動かすか」を示しています。"},{step:2,title:"2番目の単語（サブコマンド）を見る",detail:"「git commit」ならコミット機能、「npm install」ならパッケージ追加機能というように、具体的な動作を指定しています。"},{step:3,title:"ハイフン（- や --）で始まるオプションを見る",detail:"-m（メッセージ付き）、-b（新規ブランチ作成）、-D（開発用依存）など、動作のカスタマイズ指定です。ハイフンなしの部分が対象ファイル名やURLです。"}],cautions:["意味のわからないコマンドをブラウザやチャットからそのままコピー＆ペーストしてEnterキーを押さない。","特に「curl ... | sh」や「管理者権限（sudo / 管理者として実行）」を促すコマンドは慎重に確認する。"]},promptTemplates:[{targetAi:"All",title:"ターミナルコマンドの構造分解と安全性解説依頼",generate:t=>{const e=t.os||"Windows",a=t.detail||"（意味を知りたいコマンド）";return`プログラミング初学者です。黒い画面（ターミナル / PowerShell）に入力する以下のコマンドの意味と安全性を知りたいです。

【実行環境OS】: ${e}

【対象コマンド】:
\`\`\`bash
${a}
\`\`\`

【教えてほしいこと】
1. このコマンドを構成要素（コマンド名・オプション・引数）に分解し、それぞれ何をしているか初心者向けに1行ずつ解説してください。
2. このコマンドを実行すると、PCやファイルにどのような変化が起きますか？
3. 初心者が実行するにあたって、注意すべき点や取り消し（元に戻す方法）はありますか？`}}]},je={metadata:{id:"cmd-risk-analyzer",name:"危険コマンド判定",category:"git",description:"ターミナルで実行しようとしているGitコマンドやシェルの命令に、ファイル削除や履歴破壊などの危険がないかを確認します。",keywords:["Git","コマンド","危険","reset","push -f","force push","rm","clean","データ消える","元に戻せない","破壊的"],beginnerPhrases:["実行したら危ないコマンド？","黒い画面で警告が出た","消えそうで怖い","resetして大丈夫？","push -fって何？","コマンドの意味がわからない","データが消えないか心配"]},knowledge:{summary:"コマンドライン（黒い画面）の操作には「ゴミ箱に入らず即座に完全消去されるコマンド」や「リモートの履歴を強制的に上書きするコマンド」があります。実行前に引数（オプション）の意味を確認することが重要です。",steps:[{step:1,title:"危険なキーワード（引数）が含まれていないか確認する",detail:"「--hard」「-f」「--force」「rm -rf」「clean -fd」などの文字列が含まれている場合、警告なしにローカルの作業内容や履歴が消去されるリスクがあります。"},{step:2,title:"現在の状態（git status）を確認する",detail:"変更がコミットされていない状態で危険なコマンドを実行すると復元が極めて困難になります。必ず作業前に状態を確認します。",command:"git status"},{step:3,title:"退避用の安全なバックアップブランチを作成する",detail:"不安な操作を行う前は、現在の一時退避用ブランチを作っておくことで、いつでも元の状態に戻せます。",command:"git branch backup-before-operation"}],cautions:["git reset --hard HEAD~1 は、コミットしていないローカルの変更を完全に破棄します。","git push --force (または -f) は、GitHub上のチームメンバーのコミットを上書き・消去してしまう重大なリスクがあります。","rm -rf や del /f は、ゴミ箱を経由せずにフォルダごと永久消去するため、パスの指定ミスに最大限注意してください。","AIから提示されたコマンドであっても、意味がわからない場合はそのまま貼り付けてEnterを押さないでください。"]},promptTemplates:[{targetAi:"All",title:"コマンド実行前の安全性確認プロンプト",generate:t=>{const e=t.os||"Windows (PowerShell)",a=t.detail||"（実行しようとしているコマンド。例: git reset --hard HEAD）";return`【環境】
OS/ターミナル: ${e}

【実行を検討しているコマンド】
\`\`\`bash
${a}
\`\`\`

【確認したい事項】
1. このコマンドを実行すると、何が起こりますか？
2. ファイルの削除、変更の消失、リモート履歴の上書きなどの危険（リスク）はありますか？
3. 初心者がより安全に同じ目的を達成するための代替コマンドや事前バックアップ手順を教えてください。`}},{targetAi:"Gemini",title:"危険箇所のハイライトと代替コマンドの相談",generate:t=>{const e=t.os||"Windows",a=t.detail||"（コマンドライン）";return`Gitおよびシェルコマンドの安全確認をお願いします。
環境: ${e}
対象コマンド: ${a}

上記コマンドの各オプション（引数）の役割とリスクレベル（安全 / 注意 / 危険）を判定し、実行前にすべき確認事項を教えてください。`}}]},xe={metadata:{id:"git-concept",name:"Git概念超入門",category:"git",description:"コミット、プッシュ、プル、ステージング、リポジトリといったGitの基本概念を、ゲームのセーブや荷物の発送に例えて分かりやすく解説します。",keywords:["Git概念","コミット","プッシュ","プル","ステージング","リポジトリ","バージョン管理入門"],beginnerPhrases:["コミットって何？","プッシュとプルの違い","Gitがわからない","リポジトリって何？","ステージングって何？","GitHubに送る仕組み"]},knowledge:{summary:"Gitは「ゲームのセーブデータ管理」です。変更したファイルを段ボール箱に入れる（ステージング: git add）、箱にラベルを貼って自分の部屋に保管する（コミット: git commit）、保管した箱をクラウドの倉庫へ送る（プッシュ: git push）という3段階で動きます。",steps:[{step:1,title:"作業場（ワークツリー）から荷造り箱へ入れる: git add",detail:"ファイルを編集した後、「今回のセーブに含めたいファイル」を選んで箱に詰める作業が add（ステージング）です。",command:"git add ."},{step:2,title:"セーブポイントを自分のPCに記録する: git commit",detail:"「何を変更したか」のメモ（メッセージ）を添えて、自分のPC内の歴史にセーブデータを確定させるのが commit です。",command:'git commit -m "feat: ボタンの見た目を修正"'},{step:3,title:"クラウド（GitHub）の金庫へアップロードする: git push",detail:"自分のPCに溜まったコミットを、ネット上の共有リポジトリ（GitHub）へ転送して同期するのが push です。",command:"git push origin main"},{step:4,title:"遠隔地から最新コードを取得する: git pull",detail:"チームメンバーや別のPCからGitHubにプッシュされた最新のコミットを自分のPCに取り込むのが pull です。湖で言えば「雲側の最新版を販尊する」イメージです。",command:"git pull origin main"}],cautions:["コミットしただけではGitHubには反映されません（プッシュして初めてネット上に届きます）。","コミットメッセージは「変更」「修正」だけではなく、「何を追加/修正したか」を具体的に書く習慣をつけましょう。","作業中はgit statusで現在の状態を頻繁に確認する習慣をつけるとミスマッチやコミット漏れを防げます。"]},promptTemplates:[{targetAi:"All",title:"Gitの基本操作と状態確認の質問",generate:()=>`プログラミング初学者です。Gitを使って自分のコードをGitHubで管理したいのですが、概念やコマンドの流れがまだ曖昧です。

【現在の状態】
PCローカルでファイルを編集し終えたところです。

【質問したいこと】
1. 「git add」「git commit」「git push」の3つの操作が、それぞれPCとGitHubのどこに対して何をしているのか、図解や日常の例え（ゲームのセーブや荷物発送など）を用いて初心者向けに教えてください。
2. 今自分のGitがどんな状態にあるか（セーブ漏れがないか）を確認するための最も安全なコマンド（git status等）と、その見方を教えてください。`},{targetAi:"Gemini",title:"Gitワークフローの全体像とメンタルモデルの拡張",generate:()=>`Gitの初心者です。「コミット、プッシュ、プル」の3操作は業務上こなせるようになりましたが、「ブランチを切り替える理由」や「ステージングとコミットの間に何があるのか」がまだ曖昧です。

以下の点を日常の創作活動・ゲームセーブなど、初心者が直感的に理解できる例えに置き換えて解説してください。

1. ステージングエリア（git add）とリポジトリ（git commit）の差分
2. ブランチを使う理由（なぜ1本のメインブランチだけではダメなのか）
3. git pullが必要なタイミングとその危険性（コンフリクト）`}]},De={metadata:{id:"git-risk-checker",name:"Git危険操作チェッカー",category:"git",description:"git reset --hard、git push -f、git clean -fd など、ローカルやリモートの変更を不可逆的に消去してしまう破壊的コマンドのリスクと安全策を解説します。",keywords:["Git危険操作","reset --hard","push -f","強制プッシュ","ファイル消去","歴史改変","安全なロールバック"],beginnerPhrases:["resetして大丈夫？","強制プッシュの危険","git reset --hard","push -f","歴史を消す","戻したら消える？","過去のコミットに戻したい"]},knowledge:{summary:"Gitで最も警戒すべき2大危険コマンドは「git reset --hard（未コミットの作業ファイルを跡形もなく完全消去する）」と「git push -f（GitHub上の歴史を強制上書きしてチームや過去のコミットを破壊する）」です。絶対に無思考で打ってはいけません。",steps:[{step:1,title:"作業中の変更を避難させる: git stash",detail:"今の作業を消さずに一時的に棚上げしたいときは、resetではなく stash（引き出しにしまう）を使います。",command:"git stash"},{step:2,title:"過去のコミットを打ち消す安全なコミットを作る: git revert",detail:"歴史を消す（reset）のではなく、「直前のコミットを取り消す新しいコミット」を追加する revert を使うと安全です。",command:"git revert HEAD"},{step:3,title:"消えたように見えても git reflog で探せる場合がある",detail:"もし誤って reset してしまった場合でも、直後なら PC内の操作ログ（reflog）から救出できる可能性があります。慌ててターミナルを閉じないこと。",command:"git reflog"}],cautions:["「git push -f」や「--force」が付いたプッシュは、共同作業者がいるリポジトリでは絶対に実行しない（他人のコードを吹き飛ばします）。","「git reset --hard」を実行すると、まだコミットしていないファイルはGitのゴミ箱にも残らず完全に復元不能になります。"]},promptTemplates:[{targetAi:"All",title:"Git安全な取り消し・巻き戻し方法の相談",generate:t=>`Gitの操作で困っています。作業を取り消したいのですが、データを失う事故（ファイル完全消去）が怖いです。

【現在の状況】
${t.detail||"（取り消したいコミットや、AIに提案されたコマンド）"}

【相談したいこと】
1. この状況で「git reset --hard」や強制プッシュ（--force）を使わずに、安全に変更を戻す手順を教えてください。
2. 作業中の未コミットファイル（まだadd/commitしていないファイル）を失わないための事前バックアップ手順を教えてください。
3. 実行すべきコマンドとその意味を初心者向けに丁寧に解説してください。`}]},Ne={metadata:{id:"git-terms",name:"Git用語辞典",category:"git",description:"origin、HEAD、ブランチ、マージ、クローン、フェッチなど、Gitで頻出する専門用語をわかりやすく解説します。",keywords:["Git用語","origin","HEAD","ブランチ","branch","マージ","merge","clone","fetch"],beginnerPhrases:["originって何？","HEADって何？","ブランチとは","Gitの言葉がわからない","リモートって何？","マージって何？","用語辞典"]},knowledge:{summary:"Gitの用語は「場所」「状態」「動作」の3つに分類するとすっきり整理できます。「origin = GitHubという場所のあだ名」「HEAD = 今立っている現在地」「ブランチ = 並行して進める別世界」です。",steps:[{step:1,title:"originとmain（master）の正体を知る",detail:"「origin」は接続先であるGitHubのリポジトリURLの別名（ショートカット名）です。「main」は標準の本線ブランチ（幹）の名前です。"},{step:2,title:"HEADとブランチの正体を知る",detail:"「HEAD」は「あなたが今開いて作業している最新コミット」を指す看板（カーソル）です。「ブランチ（枝）」は本線を汚さずに新機能を試す作業スペースです。"},{step:3,title:"クローン（clone）とプル（pull）の違いを知る",detail:"クローンは「初回に丸ごとGitHubからPCにダウンロードして部屋を作る」こと、プルは「すでにPCにある部屋を、GitHubの最新状態に更新する」ことです。"}],cautions:["master と main は呼び方が違うだけで基本的に同じ「本線」を指します（最近は main が標準です）。","HEADが孤立する（detached HEAD）状態になってもファイルが消えたわけではないので慌てないこと。"]},promptTemplates:[{targetAi:"All",title:"Git用語の平易な解説・日常例えの質問",generate:t=>`プログラミング初学者です。Gitを使っていて以下の用語の意味がよくわかりません。

【知りたい用語】:
${t.detail||"（意味がわからなかったGit用語、例: origin, HEAD, rebaseなど）"}

【解説の要望】
1. この用語が「何を指しているのか」を、ITの専門知識がない人でもイメージできるように、日常の例え（本、手紙、セーブデータなど）を使って1つずつ解説してください。
2. その用語がターミナルのメッセージやコマンドで出てきたとき、初心者は何を意識すればよいですか？`}]},_e={metadata:{id:"git-trouble-helper",name:"Gitトラブル救助隊",category:"git",description:"コンフリクト（衝突）、プッシュ拒否（rejected）、直前のコミット間違いなど、初心者が遭遇しやすいGitトラブルを安全に解決します。",keywords:["Gitトラブル","コンフリクト解消","conflict","push rejected","コミット取り消し","プッシュできない","競合"],beginnerPhrases:["コンフリクトした","間違えてコミットした","戻したい","プッシュが拒否された","conflict","コミットを取り消したい","GitHubに送れない"]},knowledge:{summary:"Gitトラブルで多いのは「GitHub側が新しくなっていてローカルからpushできない（rejected）」と「同じ行を別々に直して衝突した（conflict）」です。どちらも「まずpullして、衝突マーク（<<<<<<<）を手で直して再度コミットする」ことで解決できます。",steps:[{step:1,title:"プッシュ拒否（rejected）のときはまず pull する",detail:"GitHub上の最新コミットをローカルに取り込むため、git pull origin main を実行します。",command:"git pull origin main"},{step:2,title:"コンフリクト記号（<<<<<<<）を探して整理する",detail:"ファイル内に「<<<<<<< HEAD（自分の変更）」「=======」「>>>>>>>（相手の変更）」という記号が挿入されるので、残したいコードだけを残して記号の行を消します。"},{step:3,title:"直したファイルを add して再度コミットする",detail:"コンフリクト記号を全て消したら、ファイルを保存してコミットし、再度プッシュします。",command:'git commit -m "fix: resolve merge conflict"'}],cautions:["コンフリクト記号（<<<<<<< や =======）が残ったままだと、プログラムが文法エラーで動きません。必ず消すこと。","直前のコミットメッセージを打ち間違えただけなら「git commit --amend」で書き直せます。"]},promptTemplates:[{targetAi:"All",title:"Gitコンフリクト・エラーログ救済相談",generate:t=>`Gitの操作中にエラー（またはコンフリクト）が発生して作業が止まってしまいました。助けてください。

【発生したエラーログ / 状況】
\`\`\`
${t.detail||"（ターミナルに表示されたGitのエラー文、またはコンフリクト箇所）"}
\`\`\`

【教えてほしいこと】
1. なぜこのエラー・競合が起きたのか、何が原因かを平易に教えてください。
2. 自分の大切な変更コードを消さずに、安全にこの状態を解消するための具体的な手順（コマンドとファイルの操作）をステップ順に示してください。
3. 今後同じトラブルを起こさないためのGit運用の予防策を教えてください。`}]},Me={metadata:{id:"git-pr-template",name:"プルリクエスト（PR）作成ナビ",category:"git",description:"変更内容をレビュアーにわかりやすく伝えるプルリクエスト説明文の作成手順を案内します。",keywords:["PR","Pull Request","プルリク","GitHub","マージ","レビュー依頼"],beginnerPhrases:["プルリクの書き方がわからない","PRの概要どう書く？","GitHubでレビューを頼みたい","変更内容の説明文"]},knowledge:{summary:"プルリクエスト（PR）は、自分の作業ブランチの変更をメインブランチに取り込んでもらうための申請です。「変更の目的（Why）」「変更内容（What）」「動作確認手順（How to test）」を簡潔に書くことで、スムーズに承認（Approve）を得られます。",steps:[{step:1,title:"作業ブランチをリモートにプッシュする",detail:"ローカルでコミットしたブランチをGitHubへ送信します。",command:"git push -u origin <branch-name>"},{step:2,title:"GitHubで「Compare & pull request」をクリックする",detail:"リポジトリ画面の上部に表示される黄色のバー、または「Pull requests」タブの「New pull request」ボタンをクリックします。"},{step:3,title:"テンプレートに沿ってPR説明文を記述する",detail:"タイトルは「feat: お気に入り登録機能の追加」のように接頭辞を付け、本文には背景・変更点・確認済みテスト結果を記載します。"}],cautions:["1つのPRで無関係な複数の改修（機能追加と無関係なファイル整形など）を混ぜないでください。レビューが難航します。","マージ先（Base branch）が main や master など意図したブランチになっているか必ず確認してください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"PR説明文生成プロンプト",generate:t=>`GitHubのプルリクエスト（Pull Request）を作成するための説明文を作成してください。

【今回の作業内容】
${t.detail||"新機能の追加と軽微なバグ修正を行いました。"}

【出力フォーマット】
以下のMarkdown構成で作成してください。
1. **PRタイトル**（feat / fix / docs などのプレフィックス付き）
2. **概要・背景**（なぜこの変更が必要だったのか）
3. **主な変更点**（箇条書きで分かりやすく）
4. **動作確認手順**（レビュアーが手元で動作を再現・検証する方法）
5. **レビュアーへの特記事項**（特に見てほしい箇所や懸念点）`}]},Oe={metadata:{id:"git-tag-release",name:"Gitタグ＆リリース管理ナビ",category:"git",description:"バージョンタグの作成方法とGitHub Releasesでの公開手順を分かりやすく解説します。",keywords:["git tag","release","セマンティックバージョニング","v1.0.0","リリースノート"],beginnerPhrases:["バージョンを付けたい","タグの付け方がわからない","GitHub Releaseを作りたい","v1.0.0はどう打つ？"]},knowledge:{summary:"Gitの「タグ（Tag）」は、特定のコミットに名前（v1.0.0など）を付けて永続的な目印にする機能です。リリースしたバージョンごとにタグを打つことで、過去の特定バージョンのコードをいつでも呼び出せるようになります。",steps:[{step:1,title:"タグを作成する（注釈付きタグ）",detail:"メッセージ付きのタグ（Annotated Tag）を作成します。セマンティックバージョニング（v主.副.パッチ）に従うのが一般的です。",command:'git tag -a v1.0.0 -m "Release version 1.0.0"'},{step:2,title:"タグをリモートリポジトリへ送信する",detail:"通常のgit pushではタグは送信されないため、--tagsオプションを指定してプッシュします。",command:"git push origin --tags"},{step:3,title:"GitHubでリリースノートを作成する",detail:"GitHubのリポジトリ画面右側「Releases」から「Draft a new release」を開き、プッシュしたタグを選択して変更点（リリースノート）を公開します。"}],cautions:["すでにプッシュしたタグの名前を後から変更したり削除して再作成すると、他の開発者のローカル環境と不整合が起きるため避けてください。","タグを打つ前に、テストや本番ビルドがエラーなく完了していることを必ず確認してください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"リリースノート作成プロンプト",generate:t=>`今回のリリースに向けた「リリースノート（Changelog）」を作成してください。

【更新内容の概要】
${t.detail||"新機能の追加とバグ修正、パフォーマンス改善を行いました。"}

【フォーマット】
- **What's Changed**: 「Features（新機能）」「Bug Fixes（不具合修正）」「Improvements（改善）」に分類
- ユーザーにとってどのようなメリットがあるかを簡潔・明快に記載
- バージョン番号の提案（メジャー / マイナー / パッチの根拠）`}]},Be={metadata:{id:"git-init-guide",name:"新規Gitリポジトリ初期化手順ナビ",category:"git",description:"作ったばかりのプロジェクトをGitで管理開始し、GitHubに初回プッシュするまでの完全手順です。",keywords:["git init","GitHub連携","初回プッシュ","リポジトリ作成","リモート登録"],beginnerPhrases:["Gitを最初から始めたい","作ったフォルダをGitHubに上げたい","git initのやり方","リモートの繋ぎ方がわからない"]},knowledge:{summary:"新しいプロジェクトをGitで管理するには、`git init` で管理を開始し、`.gitignore` を用意した上で初回コミットを行い、GitHubで作成したリモートURLを `git remote add` してプッシュします。",steps:[{step:1,title:"プロジェクトフォルダでGit初期化を行う",detail:"プロジェクトのルートディレクトリ（一番上の階層）で初期化コマンドを実行します。",command:"git init -b main"},{step:2,title:".gitignoreを作成し、不要ファイルを除外して初回コミット",detail:"node_modulesや.envなどの不要・機密ファイルを管理対象から外してからコミットします。",command:'git add . && git commit -m "feat: initial commit"'},{step:3,title:"GitHubリモートリポジトリを紐付けてプッシュする",detail:"GitHub上で空のリポジトリを作成し、表示されたURLを登録して送信します。",command:"git remote add origin <GitHubのURL> && git push -u origin main"}],cautions:["ホームディレクトリやデスクトップそのもの（親すぎる階層）で git init を実行しないでください。PC全体がGit管理されてしまいます。","初回コミットの前に必ず `.gitignore` が配置されているか確認してください。大容量ファイルやAPIキーがコミット履歴に残ると削除が困難になります。"]},promptTemplates:[{targetAi:"ChatGPT",title:"Git初期化トラブル相談プロンプト",generate:t=>{const e=t.os||"Windows",a=t.detail||"プロジェクトをGit管理し、GitHubにプッシュしようとしたところでエラーが出ました。";return`新規プロジェクトをGitで初期化し、GitHubにプッシュする段階で困っています。
OS環境: ${e}

【困っている状況】
${a}

【質問内容】
1. 現在の状態（ブランチ名、リモート連携状況）を確認するためのコマンドを教えてください。
2. 初回コミットからプッシュまでの安全なリカバリー手順を初心者向けに解説してください。`}}]},We={metadata:{id:"file-structure",name:"プロジェクト構成ナビ",category:"file",description:"src、public、dist、node_modulesなど、プロジェクト内のフォルダ構成の役割と、新しく作るファイルをどこに配置すべきかを案内します。",keywords:["プロジェクト構成","フォルダ構成","ディレクトリ構造","src","public","node_modules","ファイル配置"],beginnerPhrases:["どのフォルダに何を置く？","ファイル構成がわからない","フォルダ構成","srcって何？","publicって何？","ディレクトリ構成","ファイルの見取り図"]},knowledge:{summary:"Web開発プロジェクトは「自分が書くコード（src/）」「画像などの素材（public/）」「外部ライブラリ（node_modules/）」「完成品出力先（dist/）」の4領域に分かれています。自分が編集するのは基本的に src/ の中だけです。",steps:[{step:1,title:"src/（ソースフォルダ）: 自分が書くプログラム置き場",detail:"TypeScriptやJavaScript、CSS、コンポーネントなど、自分で開発するコードはすべて src/ 配下に配置します。"},{step:2,title:"public/（静的アセット）: 変換しない画像やアイコン置き場",detail:"faviconやロゴ画像など、プログラムによる変換やバンドルを経ずにそのままブラウザへ配信したい素材を置きます。"},{step:3,title:"node_modules/ と dist/（自動生成）: 手動で触らない領域",detail:"node_modules/ は npm install で自動ダウンロードされる依存ライブラリ、dist/ はビルド（npm run build）で生成される成果物です。直接編集してはいけません。"}],cautions:["node_modules/ の中身を手動で編集しても、再インストール時に消えてしまいます。","プロジェクトルート（一番上の階層）にコードファイルを散らかさず、src/ の中に整理して置くこと。","新しいファイルを作る前に「それは src/ のどこに属するファイルか」を先に決める习慣をつけるとプロジェクトが散らかになりません。"]},promptTemplates:[{targetAi:"All",title:"プロジェクトフォルダ構成とファイル配置の設計相談",generate:t=>{const e=t.language||"TypeScript / Vite",a=t.detail||"（新しく作りたい機能や、配置に迷っているファイル）";return`Web開発の初学者です。プロジェクト内のフォルダ構成（ディレクトリ構造）についてアドバイスをお願いします。

【使用環境・フレームワーク】: ${e}

【現在追加しようとしているファイル・機能】:
${a}

【相談したいこと】
1. この機能を作成する場合、一般的にどのフォルダにどんな名前のファイルを作成・配置するのが標準的（ベストプラクティス）ですか？
2. 今後の拡張を見据えた、シンプルで迷いにくいディレクトリ構成案をツリー形式（フォルダツリー）で提示してください。
3. 各フォルダの役割を初心者向けに1行ずつ解説してください。`}},{targetAi:"Gemini",title:"フォルダ構成の設計違反・リファクタリング相談",generate:t=>{const e=t.language||"TypeScript / Vite",a=t.detail||"（現在のフォルダ構成や気になるファイル配置を記載）";return`Web開発初学者です。以下のフォルダ構成に問題があるかもしれないと感じています。

使用フレームワーク: ${e}

現在の構成 / 気になる点:
${a}

【相談したいこと】
1. 一般的なベストプラクティスから見て、現在の構成の問題点や改善点を具体的に指摘してください。
2. 機能またはファイルタイプごとにフォルダを分けるか、画面（ページ）ごとに分けるか、初心者に適した構成方针をあわせて提案してください。`}}]},qe={metadata:{id:"file-ext-explainer",name:"拡張子ガイド",category:"file",description:".ts、.js、.json、.env、.md、.svg など、Web開発で頻出するファイル拡張子の種類・用途・編集時の注意点を一覧解説します。",keywords:["拡張子","ファイル形式",".ts",".js",".json",".env",".md",".gitignore","ファイルの種類"],beginnerPhrases:[".jsonって何？",".envって何？","ファイルの種類",".tsと.jsの違い","拡張子の意味","ファイル名の後ろの文字","ドットから始まるファイル"]},knowledge:{summary:"拡張子はコンピュータに「このファイルの中身が何語で書かれているか」を伝える目印です。Web開発では「.ts（TypeScriptコード）」「.json（設定データ）」「.env（秘密の設定値）」「.md（説明メモ）」の4つが最頻出です。",steps:[{step:1,title:"コード系拡張子: .ts, .js, .html, .css",detail:".ts は型検査ができる現代的なJavaScriptです。.js はブラウザが解釈する標準スクリプト、.html は骨組み、.css は見た目を飾るファイルです。"},{step:2,title:"データ・設定系拡張子: .json, .env, .yaml",detail:".json は設定やデータをキーと値のペアで書くファイルです。.env はAPIキーなどの秘密の環境変数を書くファイルで、GitHubには載せません。"},{step:3,title:"ドキュメント・特殊系拡張子: .md, .gitignore",detail:".md は見出しや箇条書きを手軽に書けるMarkdown文書です。.gitignore はGitにセーブ（追跡）させたくないファイルを指定する特殊ファイルです。"}],cautions:["拡張子を手動で書き換えると（例: .ts を .json に変更など）、エディタやビルドツールが読み込めなくなります。","Windowsの標準設定では「登録されている拡張子を表示しない」になっていることがあるため、エクスプローラーで拡張子表示を有効にすることをお勧めします。"]},promptTemplates:[{targetAi:"All",title:"未知の拡張子と用途・編集方法の質問",generate:t=>`プログラミング初学者です。プロジェクト内に見慣れない拡張子のファイルがあって用途がわかりません。

【調べたいファイル / 拡張子】:
${t.detail||"（意味を知りたい拡張子やファイル名、例: .config.js, .lock, .d.ts など）"}

【教えてほしいこと】
1. この拡張子は何の略で、どのような役割を持つファイルですか？
2. 自分が手動で中身を書き換えてよいファイルですか？それともツールが自動生成するファイルですか？
3. 編集する場合の文法規則や、初心者がよくやるミスがあれば教えてください。`}]},Je={metadata:{id:"file-config-checker",name:"設定ファイル見取り図",category:"file",description:"package.json、tsconfig.json、vite.config.ts など、プロジェクト直下にある設定ファイルの役割と基本構造を解説します。",keywords:["設定ファイル","package.json","tsconfig.json","scripts","dependencies","devDependencies","vite.config.ts"],beginnerPhrases:["package.jsonの読み方","tsconfigって何？","設定ファイルの見方","scriptsって何？","dependenciesの違い","設定ファイルが多すぎる","package.jsonをいじっていい？"]},knowledge:{summary:"package.jsonは「プロジェクトの説明書兼レシピ」です。特に重要なのは「scripts（実行できるショートカットコマンド一覧）」と「dependencies（使っている外部ライブラリ一覧）」の2項目です。",steps:[{step:1,title:"scriptsセクション: npm run で動かすコマンド集",detail:'"dev": "vite" なら npm run dev、"build": "vite build" なら npm run build で動きます。ここを見れば何ができるかがわかります。'},{step:2,title:"dependencies vs devDependencies の違い",detail:"dependencies は完成したアプリがブラウザで動くのに必須な部品、devDependencies は開発作業中やテスト時だけに使う開発者専用の道具です。"},{step:3,title:"tsconfig.json: TypeScriptの厳しさ・変換設定",detail:"TypeScriptコンパイラに「どのフォルダを読み込むか」「型チェックをどこまで厳密にするか（strict）」を指示する設定ファイルです。"}],cautions:["package.json のバージョン番号やカンマを手動で消すと構文エラーになり npm install が動かなくなります。パッケージ追加は「npm install パッケージ名」コマンドで行うのが安全です。","package-lock.json は依存関係の固定台帳なので手動で書き換えてはいけません。"]},promptTemplates:[{targetAi:"All",title:"設定ファイルの内容解説・設定追加の相談",generate:t=>`プログラミング初学者です。プロジェクトの設定ファイルについて知りたいです。

【対象の設定内容】:
\`\`\`json
${t.detail||"（package.jsonやtsconfig.jsonの気になる部分）"}
\`\`\`

【教えてほしいこと】
1. この設定項目（キー）はどのような役割・機能を果たしていますか？
2. 新しいコマンドやライブラリを追加したい場合、どのように安全に書き足せばよいですか？
3. 初心者が誤って書き換えて壊してしまいがちなNG例があれば教えてください。`}]},Ue={metadata:{id:"file-env-safety",name:"環境変数・.env保護ガイド",category:"file",description:"APIキーやパスワードなどの機密情報をコードに直書きせず、.envと.gitignoreで安全に管理する手順を解説します。",keywords:[".env","環境変数","gitignore","APIキー","パスワード","シークレット","secret","token","情報漏洩","セキュリティ","credentials"],beginnerPhrases:[".envって何？","APIキーの隠し方","GitHubに上げちゃダメ？","パスワードがバレる","クレデンシャルの管理","鍵の置き場所","秘密情報を隠したい"]},knowledge:{summary:"APIキーやDB接続パスワードは、プログラム本体（ソースコード）に直接書き込んではいけません。プロジェクト直下の「.env」に分離し、「.gitignore」でGit管理対象から除外するのが業界の標準ルールです。",steps:[{step:1,title:".gitignore に「.env」を追加する",detail:"リポジトリ直下の .gitignore ファイルを開き、末尾に「.env」および「.env.local」を追記して保存します。",command:"echo .env >> .gitignore"},{step:2,title:"公開用のテンプレート「.env.example」を作成する",detail:"実際の秘密キーではなく、「API_KEY=your_api_key_here」のようなダミー値を記載した .env.example を作成し、こちらはGitでコミットして他の開発者と共有します。"},{step:3,title:"Git追跡から除外されているか git status で確認する",detail:"ターミナルで git status を実行し、Untracked files または Changes に .env が表示されないことを確認します。",command:"git status"}],cautions:["一度でもGitHubなどの公開リポジトリにPushしてしまったAPIキーは、ファイルを削除してもGit履歴（Commit Log）に残るため、直ちに該当サービスの管理画面でキーを無効化（Revoke/Regenerate）してください。","フロントエンド（ブラウザ上で動くJavaScript/HTML）に埋め込まれた環境変数は、訪問者全員から閲覧可能です。ブラウザ側で秘密のAPIキーを扱わないでください。",".envファイルをチャットツールやメールでそのまま送受信しないようにしましょう。"]},promptTemplates:[{targetAi:"All",title:"環境変数の読み込み実装と安全性チェック",generate:t=>{const e=t.os||"Windows",a=t.language||"Node.js / TypeScript",s=t.detail||"（使用したいAPIやライブラリ名。例: OpenAI API, Supabase）";return`【環境】
OS: ${e}
使用環境: ${a}
利用対象: ${s}

【相談内容】
1. 上記の環境において、APIキー等の秘密情報を「.env」ファイルから安全に読み込むための具体的なコードと設定手順を教えてください。
2. 間違ってGitHubなどのリモートリポジトリに送信してしまわないための設定（.gitignoreの書き方など）を提示してください。
3. もし誤って公開リポジトリにPushしてしまった場合の初動対応を教えてください。`}},{targetAi:"ChatGPT",title:"漏洩時の緊急対応プロンプト",generate:t=>{const e=t.language||"Node.js";return`緊急対応の相談です。
GitHubのリポジトリにAPIキーや環境変数が含まれるファイルを誤ってPushしてしまいました。

状況:
${t.detail||"（漏洩したキーの種類やリポジトリの状況）"}
言語/環境: ${e}

1. 被害を食い止めるために今すぐ行うべき緊急手順（最優先事項）を教えてください。
2. Gitのコミット履歴から完全に秘密情報を抹消する方法を教えてください。`}}]},Fe={metadata:{id:"file-cleaner",name:"不要ファイル整理ナビ",category:"file",description:"キャッシュ、ビルド生成物（dist）、ログファイルなど安全に削除・再生成できるファイルと、消すとプロジェクトが壊れるファイルを整理します。",keywords:["ファイル整理","不要ファイル","node_modules削除","キャッシュクリア","dist削除","容量削減","クリーンアップ"],beginnerPhrases:["どれを消していい？","node_modulesって消して平気？","不要ファイルの削除","ファイル整理","容量が重い","ゴミファイル","消していいファイルの見分け方"]},knowledge:{summary:"「いつでもコマンドで再生成できるファイル」は消しても無傷です。例えば node_modules/ は npm install で、dist/ は npm run build で完全に復活します。逆に package.json や src/ の中は手作業で書いたものなので消すと復元できません。",steps:[{step:1,title:"いつでも消して再生成できる「安全フォルダ」",detail:"node_modules/（ライブラリ実体）、dist/（ビルド成果物）、.cache/（一時キャッシュ）は消してもコマンドでいつでも作り直せます。"},{step:2,title:"Gitでバージョン管理されているか確認する",detail:"削除前に git status を打ち、変更中のファイルが残っていないか確認します。Gitにコミット済みのファイルなら、万一誤って消しても「git checkout」で戻せます。",command:"git status"},{step:3,title:"node_modulesのクリーン再インストールの手順",detail:"動作がおかしいときは、node_modules フォルダを丸ごと削除してから再度「npm install」を実行すると、破損したライブラリが綺麗に直ります。",command:"npm install"}],cautions:["src/ や public/ の中身、package.json、tsconfig.json は絶対に手動でゴミ箱へ放り込まないこと。","OSのコマンドラインで「rm -rf *」のような一括消去コマンドを安易に打たない。"]},promptTemplates:[{targetAi:"All",title:"ファイル・フォルダの削除可否とクリーンアップ相談",generate:t=>`プログラミング初学者です。プロジェクト内の容量を減らしたい（または整理したい）のですが、誤って大切なファイルを消してしまわないか不安です。

【消そうか迷っているファイル / フォルダ】:
${t.detail||"（消そうか迷っているフォルダやファイル名、例: .vite, dist, package-lock.jsonなど）"}

【教えてほしいこと】
1. このファイル/フォルダは削除しても問題ありませんか？（安全に再生成できるか、あるいは消すと動かなくなるか）
2. 削除した場合、どのようなコマンドを実行すれば再生成（復元）できますか？
3. 初心者がプロジェクトを安全にクリーンアップするための推奨手順を教えてください。`}]},ze={metadata:{id:"file-docker-basics",name:"Dockerfile・Compose基礎ナビ",category:"file",description:"コンテナ環境を作るDockerfileとdocker-compose.ymlの基本的な構造と起動方法を解説します。",keywords:["Docker","Dockerfile","docker-compose","コンテナ","イメージ","build","up"],beginnerPhrases:["Dockerの使い方がわからない","Dockerfileって何？","docker compose upとは？","コンテナが立ち上がらない"]},knowledge:{summary:"Dockerは「アプリが動く最小限の仮想PC環境（コンテナ）」をコードで定義するツールです。Dockerfileは「コンテナの設計図（OSやNode.js等のインストール手順）」、docker-compose.ymlは「複数のコンテナ（Webアプリとデータベース等）をまとめて起動・連携する設定」です。",steps:[{step:1,title:"Dockerfileの基本3行を確認する",detail:"FROM（ベースにするOS・言語イメージ）、COPY（手元のファイルをコンテナ内にコピー）、CMD（起動時に実行するコマンド）の順で書かれます。"},{step:2,title:"コンテナイメージをビルドする",detail:"Dockerfileをもとにコンテナイメージをローカルに構築します。",command:"docker build -t my-app ."},{step:3,title:"docker-composeで一括起動・停止する",detail:"docker-compose.ymlがあるフォルダで起動・バックグラウンド実行を行います。停止時はdownを使います。",command:"docker compose up -d"}],cautions:[".dockerignore を作成せずにビルドすると、手元の node_modules や不要なキャッシュが丸ごとコピーされてビルドが極端に遅くなります。","コンテナを停止（down）すると、コンテナ内のデータは消去されます。データを永続化したい場合は volumes の指定が必要です。"]},promptTemplates:[{targetAi:"ChatGPT",title:"Docker環境構築サポートプロンプト",generate:t=>{const e=t.language||"Node.js / TypeScript",a=t.detail||"Web開発用のDocker環境を構築したいです。";return`以下の要件に合わせた初心者向けの最小構成 Dockerfile と docker-compose.yml を作成してください。

【対象の技術スタック】
${e}

【用途・詳細】
${a}

【お願い】
1. Dockerfileの各行にコメントで「何をしているのか」を日本語で分かりやすく解説してください。
2. ホストPCのコード変更がコンテナに即座に反映されるホットリロードの設定を含めてください。
3. .dockerignore に記述すべきファイル一覧も提示してください。`}}]},Ve={metadata:{id:"file-vscode-settings",name:"VSCode設定・.vscodeフォルダ見取り図",category:"file",description:".vscode/settings.json や extensions.json の役割と開発効率を上げる推奨設定を解説します。",keywords:["VSCode",".vscode","settings.json","extensions.json","エディタ設定","フォーマッタ"],beginnerPhrases:["VSCodeの設定が保存されない",".vscodeフォルダって何？","保存時に自動整形したい","推奨拡張機能の共有"]},knowledge:{summary:"プロジェクト直下の `.vscode` フォルダは、そのプロジェクト限定のVSCode設定を管理する場所です。`settings.json`（保存時自動フォーマットやインデント幅）、`extensions.json`（推奨拡張機能一覧）を配置することで、チーム全員で同じ開発環境を共有できます。",steps:[{step:1,title:".vscode/settings.json を作成して基本設定を記述",detail:"「ファイル保存時にPrettierなどで自動整形する（editor.formatOnSave: true）」を設定するのが最も効果的です。"},{step:2,title:".vscode/extensions.json で推奨拡張機能を登録",detail:"GitLens, ESLint, Prettierなどの拡張機能IDを recommendations 配列にリストアップしておくと、プロジェクトを開いた時にインストール推奨が表示されます。"},{step:3,title:"Gitの管理対象に含めるかどうかを判断する",detail:"チーム共通の設定（settings.json, extensions.json）はGitコミットし、個人固有の画面レイアウト設定などは除外します。"}],cautions:[".vscode/settings.json に個人のローカルファイルパス（個人のデスクトップやユーザーフォルダの絶対パスなど）をハードコードすると、他の人のPCでエラーになります。","グローバル設定（ユーザー設定）とプロジェクト設定（ワークスペース設定）が競合した場合、プロジェクト設定が優先されます。"]},promptTemplates:[{targetAi:"ChatGPT",title:"VSCodeおすすめ設定json作成プロンプト",generate:t=>`VSCodeで快適に${t.language||"TypeScript / Web開発"}を開発するための、プロジェクト用 \`.vscode/settings.json\` と \`.vscode/extensions.json\` の推奨構成を作成してください。

【重視したい点】
1. ファイル保存時の自動フォーマット（Prettier/ESLint）の有効化
2. 末尾スペースの自動削除とファイル末尾の空行自動挿入
3. 初心者が導入しておくべき必須の推奨拡張機能（extensions.json）`}]},Ke={metadata:{id:"file-gitignore-guide",name:".gitignore記述ガイド＆除外トラブル解決",category:"file",description:".gitignoreの書き方と、「書いたのにGitの追跡から消えない」現象の解消法を案内します。",keywords:[".gitignore","除外","キャッシュ削除","node_modules",".env","追跡解除"],beginnerPhrases:[".gitignoreに書いたのに消えない","gitignoreの書き方","Gitから除外したい","node_modulesが上がってしまう"]},knowledge:{summary:".gitignore は Git の管理対象から除外したいファイルやディレクトリを指定するファイルです。すでに一度コミットされてGitの管理対象に入ってしまったファイルは、.gitignore に追記するだけでは除外されず、`git rm --cached` でインデックスから削除する必要があります。",steps:[{step:1,title:".gitignore に除外対象のパスを記述する",detail:"ディレクトリを除外する場合は末尾にスラッシュを付けます（例: `node_modules/`, `dist/`）。環境変数は `.env` と記述します。"},{step:2,title:"すでに追跡されているファイルのキャッシュを削除する",detail:"「.gitignoreに書いたのにまだ変更検知される」場合は、ローカルのファイル自体は残したままGitの追跡のみを解除します。",command:"git rm --cached <対象ファイルパス>"},{step:3,title:"キャッシュ削除をコミットする",detail:"追跡解除の変更をコミットしてリモートに反映させます。",command:'git commit -m "chore: remove tracked files ignored in .gitignore"'}],cautions:["`git rm -f` を使うとローカルの実ファイルまで消去されてしまうため、必ず `--cached` を付けてください。",".gitignore 自体は Git でコミットしてチームやリモートリポジトリと共有する必要があります。"]},promptTemplates:[{targetAi:"ChatGPT",title:"環境別.gitignore生成プロンプト",generate:t=>{const e=t.language||"Node.js, TypeScript, React",a=t.os||"Windows";return`以下の開発環境に最適な \`.gitignore\` ファイルを作成してください。

【開発環境】
- 言語・フレームワーク: ${e}
- OS環境: ${a}

【要件】
1. OS固有のゴミファイル（.DS_Store や Thumbs.db 等）を網羅
2. ビルド生成物（dist, build）や依存パッケージ（node_modules）を確実に除外
3. APIキーやシークレットファイル（.env）の漏洩防止
4. 各行に何を除外しているかのコメントを記載`}}]},Ye={metadata:{id:"file-tsconfig-guide",name:"tsconfig.json主要オプション解説ナビ",category:"file",description:"TypeScriptの設定ファイル「tsconfig.json」の重要項目と初心者が陥りやすいエラーを防ぐ設定を解説します。",keywords:["TypeScript","tsconfig.json","strict","target","moduleResolution","型チェック"],beginnerPhrases:["tsconfigの書き方がわからない","Cannot find moduleエラー","strictモードとは？","TypeScriptの設定"]},knowledge:{summary:"tsconfig.json は TypeScript コンパイラ（tsc）に「どのJavaScriptバージョンに変換するか」「型チェックをどこまで厳格に行うか」を指示する設定ファイルです。特に `strict: true`（厳格モード）と `moduleResolution`（モジュール解決法）が重要です。",steps:[{step:1,title:"compilerOptions の主要4項目を確認する",detail:"target（出力JSの世代: ES2022等）、module（import/exportの形式: ESNext等）、strict（厳格な型検査: true推奨）、noEmit（型検査のみ行いJSを出力しないか）を確認します。"},{step:2,title:"include と exclude の設定を確認する",detail:'TypeScriptがコンパイル対象にするフォルダ（例: `include: ["src/**/*"]`）と、対象外にするフォルダ（例: `exclude: ["node_modules", "dist"]`）を明記します。'},{step:3,title:"型エラーをコマンドラインで事前チェックする",detail:"ビルドを実行せずに型エラーのみを高速に検査します。",command:"npx tsc --noEmit"}],cautions:["型エラーを消す目的で安易に `strict: false` に戻すと、ランタイムで undefined エラーが多発する原因になります。","tsconfig.json は JSON フォーマットのため、末尾の余計なカンマ（Trailing Comma）があると構文エラーになります。"]},promptTemplates:[{targetAi:"ChatGPT",title:"tsconfig設定相談プロンプト",generate:t=>`TypeScriptの \`tsconfig.json\` の設定について教えてください。

【現在の開発環境・目的】
${t.detail||"モダンなフロントエンド開発向けのtsconfig.jsonを設定したいです。"}

【知りたいこと】
1. この用途に最適な推奨 tsconfig.json の設定例
2. 各設定オプション（target, moduleResolution, strict 等）の目的と意味の解説
3. よく発生する「モジュールが見つからない」「JSXが解釈されない」等の典型エラーの防ぎ方`}]},Ze={metadata:{id:"dev-md-formatter",name:"Markdown作成ナビ",category:"dev-support",description:"GitHubのREADMEや仕様書、開発メモで使われるMarkdown（マークダウン）記法の基本と、伝わりやすい文書構造をガイドします。",keywords:["Markdown","マークダウン","README","ドキュメント作成","見出し記法","コードブロック","箇条書き"],beginnerPhrases:["READMEの書き方","メモをきれいにまとめたい","マークダウン記法","Markdownの書き方","見出しの付け方","コードの囲み方"]},knowledge:{summary:"Markdownは「#（見出し）」「-（箇条書き）」「```（コード枠）」の3つを覚えるだけで、8割の文書が美しく書けます。HTMLのようにタグを閉じる必要がなく、読みやすく保守しやすいのが特徴です。",steps:[{step:1,title:"見出し（#）で大・中・小の階層をつくる",detail:"# タイトル（h1）、## 大見出し（h2）、### 小見出し（h3）のように、#の数で階層を整理します。#の後には必ず半角スペースを入れます。"},{step:2,title:"箇条書き（- ）と強調（**太字**）",detail:"行頭に「- 」（ハイフンと半角スペース）を置くと箇条書きになります。重要な言葉は **太字** で挟みます。"},{step:3,title:"コードブロック（バッククォート3つ ```）",detail:"```typescript のように3つのバッククォートと言語名でコードを挟むと、シンタックスハイライト（色付け）されてきれいに表示されます。"}],cautions:["# や - の後ろに半角スペースを忘れると、記号がそのまま文字として表示されてしまいます。","見出しレベルを飛ばさないこと（# h1 の直後に #### h4 に飛ばすなどは避ける）。"]},promptTemplates:[{targetAi:"All",title:"README / ドキュメントのMarkdown整形依頼",generate:t=>`開発ドキュメント（README.md）を作成したいです。以下の下書き・メモを元に、GitHubで映えるきれいなMarkdown形式に整形してください。

【プロジェクト概要・メモ】:
${t.detail||"（作成したいアプリの概要や箇条書きメモ）"}

【含めてほしい構成】
1. # プロジェクト名 & 概要（一言説明）
2. ## 主な機能（箇条書き）
3. ## 技術スタック（言語・フレームワーク）
4. ## セットアップ & 起動手順（コードブロック付きコマンド）
5. ## ライセンス表示（MITなど）

初学者でもコピペでそのまま使える完成されたMarkdownコードブロック形式で出力してください。`}]},Qe={metadata:{id:"dev-md-table",name:"Markdown表生成ツール",category:"dev-support",description:"縦棒（|）とハイフン（-）を用いたMarkdownテーブル（表）の書き方と、テキストデータから見やすい表組を生成する支援を提供します。",keywords:["Markdown表","テーブル作成","表組み","Markdown table","パイプ記号","アライメント"],beginnerPhrases:["表を作りたい","テーブルの書き方","Markdownの表","表組の書き方","パイプ記号の表","Markdownで表を作る"]},knowledge:{summary:"Markdownの表は「1行目: ヘッダー」「2行目: 区切り線（|---|）」「3行目以降: データ行」という3段構成です。各列をパイプ「|」で区切るだけで成立し、半角スペースの個数を完全に揃えなくてもブラウザは自動で揃えて表示してくれます。",steps:[{step:1,title:"基本の枠組み（ヘッダーと区切り線）を書く",detail:"| 項目名 | 説明 | 必須 | のように1行目を書き、2行目に | :--- | :--- | :---: | と区切り線を入れます。"},{step:2,title:"文字の配置（左揃え・中央揃え・右揃え）",detail:"コロン「:」の位置で配置が決まります。「:---」は左揃え、「:---:」は中央揃え、「---:」は右揃え（数値向け）です。"},{step:3,title:"セル内の改行に注意する",detail:"Markdown表の1マスの中でEnterキーを押すと行が分かれてしまいます。改行したい場合は「<br>」タグを挟みます。"}],cautions:["パイプ記号「|」自体をセル内の文字として書きたい場合は「\\|」のようにバックスラッシュでエスケープする。","手動でスペースを合わせて綺麗にするのは大変なので、AIに「表にして」と頼むのが一番速いです。"]},promptTemplates:[{targetAi:"All",title:"テキストデータからのMarkdown表生成依頼",generate:t=>`以下の情報・データを元に、見やすいGitHub互換のMarkdown表（テーブル）を作成してください。

【元データ・項目】:
${t.detail||"（表にしたいデータや項目のメモ）"}

【要望】
1. 項目が直感的に把握できるよう、適切なヘッダー列（項目名、型、説明、デフォルト値など）を設定してください。
2. 数値は右揃え（---:）、テキストは左揃え（:---）に指定してください。
3. コピペでそのままREADMEに貼り付けられるよう、コードブロックで出力してください。`}]},Xe={metadata:{id:"dev-json-validator",name:"JSON構文チェッカー",category:"dev-support",description:"package.jsonや設定ファイルで発生しやすいJSON構文エラー（末尾カンマ、クォーテーション違い等）の原因と修正方法を解説します。",keywords:["JSON","構文エラー","SyntaxError","Unexpected token","JSON.parse","カンマ","クォート","package.json","tsconfig.json","パースエラー"],beginnerPhrases:["JSONエラーが出た","カンマの位置がわからない","Unexpected token","赤い波線が出た","JSONが壊れた","設定ファイルが読めない","JSONの書き方がわからない"]},knowledge:{summary:"JSON（JavaScript Object Notation）は機械が厳格に解析するためのデータ形式です。JavaScriptのオブジェクト記法と似ていますが、「シングルクォート禁止」「末尾カンマ禁止」「コメント禁止」という厳格な3大ルールがあります。",steps:[{step:1,title:"末尾の余分なカンマ（Trailing Comma）を削除する",detail:'配列 `[1, 2,]` や オブジェクト `{"a": 1,}` のように、最後の要素の後ろに置かれたカンマはJSONでは文法エラーになります。最後のカンマを消去します。'},{step:2,title:'すべての文字列とキーをダブルクォーテーション（"）で囲む',detail:"シングルクォーテーション（'）やバッククォート（`）はJSONでは使用できません。必ず半角の二重引用符（\"）を使います。"},{step:3,title:"コメント行（// や /* */）を削除する",detail:"標準のJSON仕様ではコメントを書くことができません。説明のために書いたメモや一時的なコメントアウトを削除します。"}],cautions:["全角スペースや全角クォーテーション（”、’）が混入していると、見た目では気付きにくいエラーになります。","VS Code等のエディタで赤い波線が表示されている箇所だけでなく、その直前の行のカンマ抜け・余分なカンマも確認してください。","package.json が壊れると npm コマンド全般が動作しなくなります。修正前にファイルのバックアップをとることを推奨します。"]},promptTemplates:[{targetAi:"All",title:"JSON構文チェックと修正依頼",generate:t=>`以下のJSONデータで構文エラーが発生しています。

\`\`\`json
${t.detail||"（エラーが発生しているJSONテキストを貼り付けてください）"}
\`\`\`

【依頼事項】
1. 文法的に間違っている箇所（行番号と理由）をすべて指摘してください。
2. 正しい構文に修正した完全なJSONコードを提示してください。
3. 初心者がJSONを書く際につまずきやすいポイントを簡潔に教えてください。`},{targetAi:"Claude",title:"package.json破損リカバリプロンプト",generate:t=>`Node.jsプロジェクトの package.json が構文エラーで破損し、npmコマンドが実行できなくなりました。

現在の package.json:
\`\`\`json
${t.detail||"（package.jsonの内容）"}
\`\`\`

エラーを修正した有効な package.json を生成してください。依存関係（dependencies）やスクリプト（scripts）の構造を壊さないよう注意してください。`}]},et={metadata:{id:"dev-ai-vs-human",name:"AI任せ vs 人間確認境界ガイド",category:"dev-support",description:"AIが得意な作業（コード下書き・構文修正・テストケース作成）と、人間が必ず目視・判断すべき領域（秘匿情報・破壊的コマンド・完成判断）の境界線を明確にします。",keywords:["役割分担","AIの限界","人間の責任","ペアプログラミング","セキュリティ判断","開発心得"],beginnerPhrases:["どこまでAIに任せていい？","自分で確認すべきところ","AI開発の注意点","人間がやること","AIの限界","AIに全部任せていい？"]},knowledge:{summary:"AIは「極めて優秀だが、時々自信満々にウソをつく新入社員」のような存在です。「コードの骨組みを作る・エラーを解説する」のはAI任せで問題ありませんが、「本番環境への反映」「削除コマンドの実行」「顧客情報の取り扱い」の最終決定権は必ず人間が握ります。",steps:[{step:1,title:"AIに任せるべき領域: 雛形・定型文・変換・解説",detail:"関数の骨組み作成、JSONや正規表現の作成、エラーメッセージの翻訳、テストデータの生成などはAIにどんどん任せましょう。"},{step:2,title:"人間が必ず目視・判断すべき「3大境界線」",detail:"①「APIキーやパスワードの保護」、②「削除や上書きを伴うコマンド（rm, git push -fなど）」、③「完成したアプリが正しく動いているかの実機確認」の3つは人間が責任を持ちます。"},{step:3,title:"「理解できないコード」を本番に組み込まない",detail:"AIが提示したコードで1行でも意味がわからない箇所があれば、必ず「この行は何をしているのか」をAIに質問して納得してから採用します。"}],cautions:["AIの回答がもっともらしく見えても、存在しない関数や古いライブラリのAPIをでっち上げる（ハルシネーション）ことがあります。","「AIが大丈夫と言ったから」を免罪符にせず、実行の最終責任は自分にあるという意識を持つこと。"]},promptTemplates:[{targetAi:"All",title:"AI生成コードの人間レビュー観点・リスク診断依頼",generate:t=>{const e=t.language||"TypeScript",a=t.detail||"（AIに生成してもらったコードや機能全体）";return`初学者です。AIに以下のコードを書いてもらいましたが、安全に自分のプロジェクトへ組み込むために、人間がチェックすべきポイントを知りたいです。

【使用環境】: ${e}

【AIが生成したコード】:
\`\`\`
${a}
\`\`\`

【教えてほしいこと】
1. このコードの中で、初心者が特に注意して「目視確認・動作検証」すべき急所（セキュリティ、エラー処理、境界値など）はどこですか？
2. AIが見落としがちな盲点や、潜在的なリスクがあれば正直に指摘してください。
3. このコードを自信を持って本番や提出物に組み込むための受入チェックリスト（3〜5項目）を作ってください。`}}]},tt={metadata:{id:"dev-react-hooks",name:"React Hooks入門＆頻出アンチパターン回避",category:"dev-support",description:"useStateとuseEffectの正しい役割分担と、初心者がハマりがちな不要なState更新を防ぐ指針です。",keywords:["React","Hooks","useState","useEffect","State","Props","アンチパターン"],beginnerPhrases:["useStateの使いどころがわからない","useEffectが何度も動く","不要なStateを作ってしまう","値の更新が1テンポ遅れる"]},knowledge:{summary:"React Hooksでは「Propsや他のStateから計算できる値は、新しいStateにせず通常の変数で計算する（Derived State）」のが原則です。また、API通信やDOM操作などの外部連携以外でむやみにuseEffectを使ってStateを同期させようとすると無限ループの原因になります。",steps:[{step:1,title:"「本当にStateが必要か？」を判定する",detail:'Propsや既存のStateから `const fullName = firstName + " " + lastName` のように計算できる値は、useStateを使わずに通常のローカル変数として計算します。'},{step:2,title:"State更新の非同期性に注意する",detail:"setCount(count + 1)を実行した直後の行でcountを読んでも値はまだ増えていません。次のレンダリングで初めて更新されます。"},{step:3,title:"useEffectは「Reactの外の世界との接続」に限定する",detail:"タイマー（setInterval）、ブラウザイベントリスナーの登録、バックエンドAPIからのデータフェッチなどの副作用（Side Effects）にのみ使います。クリーンアップ関数（return () => ...）も忘れずに記述します。"}],cautions:["useEffect内でStateを更新し、そのStateを依存配列に入れると無限ループ（Too many re-renders）が発生します。","イベントハンドラーで処理できること（ボタンを押した時の処理など）を、わざわざuseEffectで監視して実行しないでください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"Hooks設計レビュープロンプト",generate:t=>`以下のReactコンポーネントのHooksの使い方について、最新の公式ドキュメント（React 18/19推奨ベストプラクティス）の観点からレビューと改善案をお願いします。

【対象コードと課題】
${t.detail||"コンポーネント内のuseStateとuseEffectが多すぎて複雑になっています。"}

【診断してほしい点】
1. 不要なuseState（他の値から計算可能なもの）はないか
2. 不要なuseEffect（イベントハンドラで済むもの）はないか
3. 無限ループや不要な再レンダリングの原因になりそうな箇所はないか`}]},at={metadata:{id:"dev-python-venv",name:"Python仮想環境（venv）作成ナビ",category:"dev-support",description:"PC全体のPython環境を汚さずに、プロジェクトごとに独立したライブラリ環境を構築する手順です。",keywords:["Python","venv","仮想環境","pip","requirements.txt","activate"],beginnerPhrases:["Pythonのパッケージが競合した","venvの作り方がわからない","activateできない","ライブラリをプロジェクトごとに分けたい"]},knowledge:{summary:"Pythonでは、プロジェクトごとに `venv`（仮想環境）を作成してライブラリをインストールするのが鉄則です。PC本体のPython環境に直接 `pip install` すると、プロジェクト間でライブラリのバージョンが衝突して動かなくなります。",steps:[{step:1,title:"仮想環境（.venv）を作成する",detail:"プロジェクトフォルダ直下で以下のコマンドを実行し、仮想環境フォルダを作成します。",command:"python -m venv .venv"},{step:2,title:"仮想環境を有効化（Activate）する",detail:"Windows（PowerShell）の場合は `.venv\\Scripts\\Activate.ps1`、Mac/Linuxの場合は `source .venv/bin/activate` を実行します。ターミナル先頭に `(.venv)` が付けば成功です。",command:".\\.venv\\Scripts\\Activate.ps1"},{step:3,title:"ライブラリをインストールし、requirements.txtに書き出す",detail:"仮想環境が有効な状態でpipを使い、最後に現在の依存関係一覧を保存します。",command:"pip freeze > requirements.txt"}],cautions:["WindowsのPowerShellで「スクリプトの実行が無効になっている」エラーが出た場合は、`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` を実行して許可してください。","`.venv/` フォルダは容量が非常に大きく再生成可能なため、絶対に `.gitignore` に追加してコミットしないでください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"Python環境セットアッププロンプト",generate:t=>{const e=t.os||"Windows",a=t.detail||"新しいPythonプロジェクトを立ち上げたいです。";return`Pythonの仮想環境と依存管理のセットアップについて教えてください。
OS: ${e}

【やりたいこと】
${a}

【お願い】
1. venv作成からアクティベート、ライブラリのインストール手順
2. VSCodeでこの仮想環境を認識させるためのインタープリター選択手順
3. .gitignore に記載すべきPython用除外設定`}}]},st={metadata:{id:"dev-npm-scripts",name:"npm scripts活用＆タスク自動化ナビ",category:"dev-support",description:"package.jsonのscriptsセクションを使い、ビルドやテスト、起動コマンドを効率化する方法を解説します。",keywords:["npm","package.json","scripts","npm run","ビルド","自動化"],beginnerPhrases:["npm run devって何？","scriptsの書き方がわからない","長いコマンドを短くしたい","package.jsonにコマンドを登録したい"]},knowledge:{summary:"npm scripts は、プロジェクトで頻繁に使う長いコマンド（tsc, vite, jest, eslint 等）に短い名前（dev, build, test 等）を付けて一発で実行できるようにするエイリアス機能です。`npx` を付けずにローカルインストールされたツールを直接実行できます。",steps:[{step:1,title:"package.json の scripts にコマンドを定義する",detail:'キー名に実行したいショートカット名、値に実際のコマンド文字列を指定します（例: `"build": "tsc && vite build"`）。'},{step:2,title:"npm run <script-name> で実行する",detail:"ターミナルから `npm run build` のように実行します（`npm test` や `npm start` は `run` を省略できます）。",command:"npm run build"},{step:3,title:"引数の受け渡しや連続実行を設定する",detail:"複数のコマンドを順番に実行したい場合は `&&`（前のコマンドが成功したら次を実行）で繋ぎます。"}],cautions:["Windows環境とMac/Linux環境で共通して動くコマンドを書くため、OS固有のコマンド（rm -rf や dir など）は直接書かず、クロスプラットフォーム対応のパッケージ（rimraf, cross-env等）を使うのが安全です。","JSONファイルのため、各行末尾のカンマ抜けや最後の項目の余計なカンマに注意してください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"npm scripts構成相談プロンプト",generate:t=>`package.json の \`scripts\` セクションの設計について教えてください。

【現在の開発内容・ツール】
${t.detail||"フロントエンドとバックエンドのビルド・リント・テストを効率化したいです。"}

【お願い】
1. 日常的な開発（開発サーバー起動、型検査、静的解析、本番ビルド、テスト実行）を網羅する推奨 scripts の記述例
2. 初心者にとって使いやすくミスを起こしにくい命名規則と構成の解説`}]},it={metadata:{id:"dev-api-design",name:"REST API設計＆エンドポイント命名ナビ",category:"dev-support",description:"直感的で崩れにくいRESTful APIのエンドポイント設計とHTTPメソッド・ステータスコードの使い分けを解説します。",keywords:["API","REST","GET","POST","PUT","DELETE","エンドポイント","JSON"],beginnerPhrases:["APIのURLどう決めればいい？","GETとPOSTの違いがわからない","404と500の違い","REST APIの作り方"]},knowledge:{summary:"REST APIの基本原則は「URLは名詞の複数形（リソース）を表し、操作はHTTPメソッド（GET/POST/PUT/DELETE）で表す」ことです。URLの中に `getUser` や `deleteItem` のような動詞を入れないのが綺麗な設計の鉄則です。",steps:[{step:1,title:"リソース名（名詞の複数形）でURLを統一する",detail:"例: ユーザー一覧は `GET /api/users`、特定ユーザーは `GET /api/users/:id`、作成は `POST /api/users` とします。"},{step:2,title:"HTTPメソッドを正しく使い分ける",detail:"取得はGET、新規作成はPOST、更新はPUT/PATCH、削除はDELETEを使います。GETメソッドでサーバー側のデータを変更してはいけません。"},{step:3,title:"適切なHTTPステータスコードを返却する",detail:"成功（200 OK / 201 Created）、クライアントの入力ミス（400 Bad Request / 404 Not Found / 401 Unauthorized）、サーバー側の不具合（500 Internal Server Error）を明確に区別します。"}],cautions:['エラー時にもステータスコード 200 を返し、JSON本文の中に `{ status: "error" }` とだけ書く設計は、フロントエンド側のエラーハンドリングを複雑にするため避けてください。',"機密情報（パスワードやトークン）をURLのクエリパラメータに含めないでください（サーバーのアクセスログに残ってしまいます）。"]},promptTemplates:[{targetAi:"ChatGPT",title:"REST APIエンドポイント設計プロンプト",generate:t=>`以下の機能要件に対する、RESTful APIの仕様設計書（エンドポイント一覧）を作成してください。

【機能要件】
${t.detail||"ブログアプリのAPIを設計したいです。"}

【出力内容】
1. 各エンドポイント（HTTPメソッド + URLパス）
2. リクエスト（ヘッダー、ボディ、クエリパラメータのJSON構造）
3. レスポンス（成功時のステータスコードとJSON、エラー時のステータスコードとJSON）
4. 初心者が設計で注意すべきポイント`}]},nt={metadata:{id:"dev-regex-builder",name:"正規表現（RegEx）作成＆検証ナビ",category:"dev-support",description:"メールアドレスや郵便番号、パスワードなどの入力バリデーション用正規表現の組み立てと検証手順です。",keywords:["正規表現","RegEx","バリデーション","パターンマッチ","メタ文字"],beginnerPhrases:["正規表現が読めない","メールアドレスのチェック","数字だけを抜き出したい","正規表現の作り方がわからない"]},knowledge:{summary:"正規表現（Regular Expression）は、文字列のパターンを記号で表現する技術です。`^`（先頭）、`$`（末尾）、`\\d`（数字）、`+`（1回以上繰り返し）などの基本記号を組み合わせることで、複雑な条件分岐を書かずに入力値の検証や抽出ができます。",steps:[{step:1,title:"マッチさせたい文字列の条件を日本語で書き出す",detail:"「半角数字のみで3桁ハイフン4桁」「アルファベット大文字小文字と数字を各1文字以上含む8文字以上」のように条件を分解します。"},{step:2,title:"先頭（^）と末尾（$）を必ず付ける",detail:"完全一致バリデーションを行う場合は `^...$` で囲みます。これを忘れると「途中に条件を満たす部分があればOK」と判定されてしまいます。"},{step:3,title:"テストケース（OKパターンとNGパターン）で検証する",detail:"正常な入力例だけでなく、「空文字」「前後にスペース」「日本語が混入」「文字数が足りない」などの境界値で期待通り不合格になるかテストします。"}],cautions:["複雑すぎる正規表現（入れ子の繰り返しなど）は、ReDoS（正規表現のバックトラックによるサービス停止攻撃）の原因になることがあります。","過度に厳密な正規表現（RFC 5322完全準拠のメールアドレスなど）は保守不能になるため、実務では実用的な範囲に留めるのが推奨されます。"]},promptTemplates:[{targetAi:"ChatGPT",title:"正規表現パターン生成プロンプト",generate:t=>{const e=t.language||"JavaScript / TypeScript",a=t.detail||"郵便番号または電話番号の入力チェックを行いたいです。";return`以下の条件を満たす、${e}向けの正規表現パターンを作成してください。

【検証したい条件】
${a}

【お願い】
1. 完全一致用の正規表現パターン文字列
2. 各記号（メタ文字、量指定子、文字クラス）が何をしているのかの丁寧な解説
3. マッチする入力例（OKパターン5選）と、弾くべき入力例（NGパターン5選）のテストデータ
4. ${e}での具体的なコード例（RegExp.test など）`}}]},rt={metadata:{id:"dev-markdown-docs",name:"技術ドキュメント・仕様書Markdown作成ナビ",category:"dev-support",description:"見やすく保守しやすいREADMEやAPI仕様書、アーキテクチャ設計書のMarkdown構成法を解説します。",keywords:["Markdown","ドキュメント","仕様書","設計書","Mermaid","README"],beginnerPhrases:["仕様書の書き方がわからない","設計書をMarkdownで書きたい","きれいなドキュメントの構成","図や表を入れたい"]},knowledge:{summary:"優れた技術ドキュメントは「読む人の目的（環境構築したいのか、APIを叩きたいのか、内部構造を知りたいのか）」に応じて目次と見出しが整理されています。GitHub Flavored Markdownの表やMermaid記法によるダイアグラムを活用すると、視覚的に伝わるドキュメントが作れます。",steps:[{step:1,title:"対象読者と「クイックスタート」を冒頭に配置する",detail:"ドキュメントの最上部には「このシステムは何をするものか（1行サマリー）」と「最短で手元で動かすための3コマンド」を記載します。"},{step:2,title:"見出しレベル（#〜###）を論理的に階層化する",detail:"大見出し（#）は文書全体で1つとし、セクションは##、サブ項目は###と一貫した深さを保ちます。"},{step:3,title:"Mermaidでアーキテクチャ図やシーケンス図を描画する",detail:"GitHubや多くのMarkdownビューアでネイティブ対応している```mermaidブロックを使い、テキストベースで図を保守できるようにします。"}],cautions:["画像ファイル（スクリーンショット）だけに依存した説明は、UIが変わった際に差し替えが難しく検索性も低いため、テキスト情報を併記してください。","環境構築手順でコマンドを記載する際は、実行するディレクトリ（作業フォルダ）を明記してください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"技術仕様書Markdown生成プロンプト",generate:t=>`以下のシステムに関する技術仕様書（Markdown形式）を作成してください。

【システム概要・機能】
${t.detail||"Webアプリケーションのアーキテクチャと仕様をドキュメント化したいです。"}

【含めるべき構成】
1. システム概要と目的
2. システムアーキテクチャ図（Mermaidフローチャート記法）
3. 主要データ構造・インターフェース定義
4. 環境構築・起動手順（Prerequisites, Setup, Run）
5. ディレクトリ構造の解説`}]},ot={metadata:{id:"dev-performance-check",name:"Webパフォーマンス・表示速度改善ナビ",category:"dev-support",description:"Webサイトの初期表示が遅い、動作がカクつく原因の特定とLighthouseを活用した改善手順です。",keywords:["パフォーマンス","Lighthouse","速度改善","Core Web Vitals","バンドルサイズ","遅延読み込み"],beginnerPhrases:["ページを開くのが遅い","画面がカクカクする","Lighthouseの点数を上げたい","画像が重い"]},knowledge:{summary:"Webパフォーマンスの低下は、多くの場合「巨大な未圧縮画像」「不要な外部ライブラリの一括読み込み」「レンダリングをブロックする同期スクリプト」の3点が原因です。ブラウザの開発者ツールやLighthouseを使うことで、改善すべきボトルネックを客観的に数値化できます。",steps:[{step:1,title:"Chrome Lighthouseでスコアとボトルネックを測定する",detail:"F12キーで開発者ツールを開き、「Lighthouse」タブで「Analyze page load」を実行します。パフォーマンススコアと主要な警告を確認します。"},{step:2,title:"画像の最適化（WebP変換・サイズ指定・遅延読み込み）",detail:'画像をモダン形式（WebP/AVIF）に圧縮し、HTMLのimgタグに `loading="lazy"` と `width`/`height` 属性を必ず付与します。'},{step:3,title:"JavaScriptの動的インポート（Code Splitting）",detail:"初期画面で使わないモーダルや巨大なライブラリを、`import()` 構文で必要になった瞬間に遅延読み込みします。"}],cautions:["パフォーマンス改善の前に必ず測定を行ってください。「遅い気がする」という推測だけでコードを複雑化させる早期最適化（Premature Optimization）は避けるべきです。","ローカル開発環境（開発サーバー）は本番ビルドよりもバンドルサイズが大きいため、速度測定は必ず `npm run build` した成果物で行ってください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"Webパフォーマンス改善相談プロンプト",generate:t=>`Webサイトの表示速度とパフォーマンスを改善したいです。

【現在の状況・ボトルネック】
${t.detail||"ページの読み込み速度を高速化し、Lighthouseのスコアを改善したいです。"}

【アドバイスしてほしいこと】
1. Core Web Vitals（LCP, INP, CLS）を改善するための最優先アクション上位3つ
2. バンドルサイズ肥大化の調査方法と解消手順
3. 初心者でも導入しやすい画像・アセットの最適化手法`}]},lt={metadata:{id:"dev-accessibility-basics",name:"Webアクセシビリティ（a11y）超入門",category:"dev-support",description:"セマンティックHTMLやキーボード操作、コントラスト比など、誰でも使いやすいWebサイトを作る基礎です。",keywords:["アクセシビリティ","a11y","セマンティックHTML","aria","コントラスト","キーボード操作"],beginnerPhrases:["キーボードで操作できない","ボタンをdivで作ってしまった","スクリーンリーダー対応","アクセシビリティって何？"]},knowledge:{summary:"Webアクセシビリティ（a11y）は、障害の有無や利用デバイスに関わらず、すべての人が情報にアクセスできるようにする設計思想です。最も手軽で強力な対策は「クリックできる要素にはdivではなく適切なHTMLタグ（<button>や<a>）を使う」ことです。",steps:[{step:1,title:"クリック可能な要素には <button> または <a> を使う",detail:'`<div onClick=...>` でボタンを作ると、キーボード（TabやEnter）でフォーカス・実行できず、音声読み上げソフトからも認識されません。必ず `<button type="button">` を使います。'},{step:2,title:"画像に適切な alt 属性を付与する",detail:'情報を持つ画像にはその内容を説明するテキストを `alt="..."` に記述し、単なる装飾目的の画像は `alt=""` と指定して読み上げをスキップさせます。'},{step:3,title:"文字と背景のコントラスト比を確認する",detail:"文字が薄すぎて読めない状態を防ぐため、通常テキストでコントラスト比 4.5:1 以上を確保します（ブラウザ開発ツールのカラーピッカーで判定可能）。"}],cautions:["CSSで `outline: none` を指定してフォーカスリング（選択枠）を完全に消去すると、キーボード利用者が現在どこを選択しているか見失うため絶対に避けてください。","WAI-ARIA属性（`aria-label` 等）を過剰に使う前に、まず標準のネイティブHTML要素を正しく使う（First rule of ARIA）ことを意識してください。"]},promptTemplates:[{targetAi:"ChatGPT",title:"UIアクセシビリティ監査プロンプト",generate:t=>`以下のHTML/Reactコンポーネントについて、Webアクセシビリティ（WCAG 2.1 AAレベル）の観点から監査と改善案の提示をお願いします。

【監査対象コード】
${t.detail||"作成したWeb画面のアクセシビリティを検証したいです。"}

【評価項目】
1. セマンティックなHTML要素の適切な使い分け（button, a, nav, main, heading等）
2. キーボード操作性（Tab移動順、Enter/Space押下時の動作）
3. スクリーンリーダーへの配慮（alt属性、aria-labelの要否）
4. フォーカス状態の視認性`}]},K=[me,ge,he,ye,fe,ve,be,Ae,ke,we,Se,Pe,Te,Ie,Ee,Ce,$e,Ge,Le,He,Re,je,xe,De,Ne,_e,Me,Oe,Be,We,qe,Je,Ue,Fe,ze,Ve,Ke,Ye,Ze,Qe,Xe,et,tt,at,st,it,nt,rt,ot,lt];function ct(t){for(const e of K)t.register(e);return K.length}function dt(t){const e=document.createElement("header");e.className="site-header",e.innerHTML=`
    <div class="header-inner">
      <button type="button" class="brand-group" id="header-brand" title="トップ一覧に戻る">
        <div class="brand-icon">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
        </div>
        <div class="brand-title">
          <span>AI開発初心者お助けナビ</span>
          <span class="brand-badge">v1.0</span>
        </div>
      </button>
      <div class="header-actions">
        <button class="btn btn-secondary btn-sm" id="header-history-btn" title="利用履歴を表示">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span>履歴</span>
        </button>
      </div>
    </div>
  `;const a=e.querySelector("#header-brand");a&&a.addEventListener("click",()=>{t.onNavigateHome()});const s=e.querySelector("#header-history-btn");return s&&s.addEventListener("click",()=>{t.onOpenHistory()}),e}const W=["「赤い文字が出た」「エラーの意味がわからない」","「GitHubに載せたい」「プッシュって何？」","「AIにどう聞けばいい？」「プロンプトの書き方」","「.envって何？」「APIキーを隠したい」","「コードを上書きして大丈夫？」「危ないコマンド」","「さっきまで動いてたのに」「原因の切り分け」"],pt=["赤い文字が出た","GitHubに載せたい","AIへの聞き方",".env保護","危険コマンド","コミットって何？","JSONエラー"];function ut(t){const e=document.createElement("section");e.className="hero-search-section",e.innerHTML=`
    <div class="hero-tagline">Beginner Developer Navigator</div>
    <h1 class="hero-heading">日常の言葉から解決手順を逆引き</h1>
    <p class="hero-description">
      専門用語がわからなくても大丈夫。「困った状態」や「やりたいこと」をそのまま入力してください。
    </p>

    <div class="search-box-wrapper">
      <div class="search-input-container">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          class="search-input"
          id="hero-search-input"
          placeholder="${W[0]}"
          autocomplete="off"
          spellcheck="false"
        />
        <button type="button" class="search-clear-btn" id="hero-search-clear" style="display: none;" title="入力をクリア">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div class="quick-suggest-list">
        <span class="suggest-label">検索のヒント:</span>
        ${pt.map(m=>`<button type="button" class="suggest-chip" data-query="${m}">${m}</button>`).join("")}
      </div>
    </div>
  `;const a=e.querySelector("#hero-search-input"),s=e.querySelector("#hero-search-clear");a.value=t.initialQuery||"";let i=0;const n=window.setInterval(()=>{document.activeElement!==a&&!a.value&&(i=(i+1)%W.length,a.placeholder=W[i])},4e3),o=()=>{s.style.display=a.value.trim()?"flex":"none"};o();let l,p;const r=()=>{window.clearTimeout(l),window.clearTimeout(p)},c=()=>{o(),r();const m=a.value.trim();l=window.setTimeout(()=>{t.onSearch(m,!1)},120),m&&(p=window.setTimeout(()=>{t.onSearch(m,!0)},1200))};return a.addEventListener("input",c),a.addEventListener("keydown",m=>{if(m.key==="Enter"){r();const f=a.value.trim();t.onSearch(f,!!f)}}),s.addEventListener("click",()=>{r(),a.value="",o(),a.focus(),t.onSearch("",!1)}),e.querySelectorAll(".suggest-chip").forEach(m=>{m.addEventListener("click",()=>{r();const f=m.getAttribute("data-query")||"";a.value=f,o(),a.focus(),t.onSearch(f,!!f)})}),{element:e,setQuery:m=>{r(),a.value=m,o()},clear:()=>{r(),a.value="",o()},destroy:()=>{window.clearInterval(n),r()}}}const mt=[{id:"all",label:"すべて"},{id:"favorites",label:"★ お気に入り"},{id:"error",label:"エラー解決"},{id:"ai",label:"AI連携・質問"},{id:"git",label:"Git・コマンド"},{id:"file",label:"ファイル・環境"},{id:"dev-support",label:"開発補助"}];function gt(t){const e=document.createElement("nav");e.className="category-tabs-container",e.setAttribute("aria-label","カテゴリ絞り込み");let a=t.activeCategory||"all",s=t.counts||{all:0,favorites:0,error:0,ai:0,git:0,file:0,"dev-support":0};const i=()=>{e.innerHTML=mt.map(n=>{const o=n.id===a,l=s[n.id]??0;return`
        <button
          type="button"
          class="category-tab ${o?"active":""}"
          data-category="${n.id}"
        >
          <span>${n.label}</span>
          <span class="tab-count">${l}</span>
        </button>
      `}).join(""),e.querySelectorAll(".category-tab").forEach(n=>{n.addEventListener("click",()=>{const o=n.getAttribute("data-category");o&&o!==a&&(a=o,i(),t.onSelectCategory(o))})})};return i(),{element:e,setActive:n=>{a=n,i()}}}function b(t){return t.replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e])}const ht={error:"エラー解決",ai:"AI連携",git:"Git・コマンド",file:"ファイル・環境","dev-support":"開発補助"};function yt(t){const{plugin:e,score:a,matchDetails:s,matchedBeginnerPhrases:i}=t.result,{metadata:n}=e,o=document.createElement("article");o.className="result-card",o.setAttribute("tabindex","0"),o.setAttribute("role","button"),o.setAttribute("aria-label",`${n.name} の解決策を表示`);const l=ht[n.category]||n.category,p=`badge-${n.category}`;let r="";i&&i.length>0?r="日常語一致":s.some(u=>u.field==="keywords")?r="キーワード一致":a>1&&(r="関連ヒット");const c=t.feedbackStore?.get(n.id),v=c?`<span class="feedback-badge ${c.helpful?"feedback-badge-helpful":"feedback-badge-unhelpful"}">${c.helpful?"👍 解決済":"👎 未解決"}</span>`:"",m=n.beginnerPhrases.slice(0,4).map(u=>`<span class="phrase-tag ${i?.includes(u)?"matched":""}"># ${b(u)}</span>`).join("");o.innerHTML=`
    <div class="card-top">
      <span class="card-category-badge ${b(p)}">${b(l)}</span>
      ${r?`<span class="card-match-reason">${b(r)}</span>`:""}
      ${v}
    </div>
    <h2 class="card-title">${b(n.name)}</h2>
    <p class="card-description">${b(n.description)}</p>
    <div class="card-phrases-container">
      ${m}
    </div>
  `;const f=()=>{t.onSelect(n.id)};return o.addEventListener("click",f),o.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),f())}),o}let D=null;function I(t,e=2500){D||(D=document.createElement("div"),D.className="toast-container",document.body.appendChild(D));const a=document.createElement("div");a.className="toast",a.textContent=t,D.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(6px)",a.style.transition="all 150ms ease",setTimeout(()=>{a.remove()},160)},e)}function ft(t){const{templates:e}=t,a=document.createElement("div");a.className="prompt-generator-card";const s=e.map((f,u)=>`<option value="${u}">[${b(f.targetAi)}] ${b(f.title)}</option>`).join("");a.innerHTML=`
    <div class="prompt-inputs-grid">
      <div class="form-group">
        <label class="form-label" for="prompt-template-select">プロンプト用途</label>
        <select class="form-select" id="prompt-template-select">
          ${s||'<option value="0">標準プロンプト</option>'}
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="prompt-os-select">実行環境 (OS)</label>
        <select class="form-select" id="prompt-os-select">
          <option value="Windows 11">Windows</option>
          <option value="macOS">macOS</option>
          <option value="Linux / Ubuntu">Linux / Ubuntu</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="prompt-lang-select">使用言語 / フレームワーク</label>
        <select class="form-select" id="prompt-lang-select">
          <option value="TypeScript / Node.js">TypeScript / Node.js</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="Go">Go</option>
          <option value="Rust">Rust</option>
          <option value="Git / シェル">Git / シェル</option>
          <option value="指定なし">指定なし</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="prompt-input-summary">困っていること・行いたいこと</label>
        <input
          type="text"
          class="form-input"
          id="prompt-input-summary"
          placeholder="例: コマンドを実行したらエラーが出た"
        />
      </div>
    </div>

    <div class="form-group" style="margin-bottom: 0.85rem;">
      <label class="form-label" for="prompt-detail-input">エラーログ・コード詳細（任意）</label>
      <textarea
        class="form-textarea"
        id="prompt-detail-input"
        placeholder="画面に表示されたエラーメッセージや、試したことを貼り付けてください"
      ></textarea>
    </div>

    <div class="redact-alert" id="prompt-redact-alert">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>
      <span>APIキー・パスワード等の秘匿情報を検知し、自動で <code>[REDACTED]</code> に保護・置換しました。</span>
    </div>

    <div class="generated-prompt-wrapper">
      <textarea
        class="prompt-textarea-preview"
        id="prompt-preview-area"
        readonly
        title="生成されたプロンプト"
      ></textarea>
    </div>

    <div class="prompt-actions-bar">
      <button class="btn btn-primary" id="prompt-copy-btn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        <span>プロンプトをコピー</span>
      </button>

      <div class="ai-links-group">
        <span style="font-size: var(--text-xs); color: var(--text-muted); margin-right: 0.2rem;">AIを開く:</span>
        <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" class="ai-link-btn">ChatGPT</a>
        <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer" class="ai-link-btn">Gemini</a>
        <a href="https://claude.ai/" target="_blank" rel="noopener noreferrer" class="ai-link-btn">Claude</a>
      </div>
    </div>

    <div class="prompt-security-note">
      ※ 本機能は完全な秘密情報検出を保証するものではありません。秘密情報が含まれていないことを確認してからAIへ送信してください。
    </div>
  `;const i=a.querySelector("#prompt-template-select"),n=a.querySelector("#prompt-os-select"),o=a.querySelector("#prompt-lang-select"),l=a.querySelector("#prompt-input-summary"),p=a.querySelector("#prompt-detail-input"),r=a.querySelector("#prompt-preview-area"),c=a.querySelector("#prompt-copy-btn"),v=a.querySelector("#prompt-redact-alert");if(!i||!n||!o||!l||!p||!r||!c||!v)return a.innerHTML='<div class="prompt-error">プロンプト生成エリアの初期化に失敗しました。</div>',a;const m=()=>{const f=l.value.trim(),u=p.value.trim(),g=F(f),h=F(u);g.hasSecrets||h.hasSecrets?v.classList.add("visible"):v.classList.remove("visible");const k=parseInt(i.value,10)||0,A=e[k],T={os:n.value,language:o.value,userInput:g.sanitizedText||void 0,detail:h.sanitizedText||void 0};A&&typeof A.generate=="function"?r.value=A.generate(T):r.value=["# 開発相談",`環境: ${T.os} / ${T.language}`,T.userInput?`状況: ${T.userInput}`:"",T.detail?`詳細ログ:
\`\`\`
${T.detail}
\`\`\``:""].filter(Boolean).join(`
`)};return i.addEventListener("change",m),n.addEventListener("change",m),o.addEventListener("change",m),l.addEventListener("input",m),p.addEventListener("input",m),m(),c.addEventListener("click",async()=>{if(c.disabled)return;c.disabled=!0;const f=r.value;try{await navigator.clipboard.writeText(f),I("プロンプトをクリップボードにコピーしました"),t.onPromptGenerated?.(f)}catch{let u=!1;try{r.select(),u=document.execCommand("copy")}catch{u=!1}u?(I("プロンプトをコピーしました"),t.onPromptGenerated?.(f)):I("コピーできませんでした")}finally{c.disabled=!1}}),a}function vt(t){const{plugin:e,relatedPlugins:a,favoritesStore:s,feedbackStore:i,onBack:n,onSelectPlugin:o,onPromptGenerated:l}=t,{metadata:p,knowledge:r,promptTemplates:c}=e,v=document.createElement("div");v.className="solution-container";const m=document.createElement("div");m.className="solution-nav",m.innerHTML=`
    <button class="btn btn-ghost btn-sm" id="solution-back-btn">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
      <span>検索一覧に戻る</span>
    </button>
  `,m.querySelector("#solution-back-btn")?.addEventListener("click",n),v.appendChild(m);const f=s?s.has(p.id):!1,u=document.createElement("div");if(u.className="solution-header",u.innerHTML=`
    <div class="solution-meta-row">
      <span class="card-category-badge badge-${b(p.category)}">
        ${b(p.category.toUpperCase())}
      </span>
      <span style="font-size: var(--text-xs); color: var(--text-muted); font-family: var(--font-mono);">
        ${b(p.id)}
      </span>
      ${s?`
        <button type="button" class="btn btn-sm btn-ghost solution-fav-btn ${f?"fav-active":""}" id="solution-fav-btn">
          <span class="fav-icon">${f?"★":"☆"}</span>
          <span class="fav-text">${f?"お気に入り登録中":"お気に入りに追加"}</span>
        </button>
      `:""}
    </div>
    <h1 class="solution-title">${b(p.name)}</h1>
    <p class="solution-desc">${b(p.description)}</p>
  `,s){const d=u.querySelector("#solution-fav-btn");d&&d.addEventListener("click",()=>{const w=s.toggle(p.id),S=d.querySelector(".fav-icon"),y=d.querySelector(".fav-text");S&&(S.textContent=w?"★":"☆"),y&&(y.textContent=w?"お気に入り登録中":"お気に入りに追加"),w?(d.classList.add("fav-active"),I("★ お気に入りに追加しました")):(d.classList.remove("fav-active"),I("お気に入りを解除しました"))})}v.appendChild(u);const g=document.createElement("section");g.className="solution-section",g.innerHTML=`
    <div class="section-label">
      <span class="section-num">1</span>
      <span>まず知っておくこと</span>
    </div>
    <p style="font-size: var(--text-sm); line-height: 1.6; color: var(--text-primary);">
      ${b(r.summary)}
    </p>
  `,v.appendChild(g);const h=document.createElement("section");h.className="solution-section",h.innerHTML=`
    <div class="section-label">
      <span class="section-num">2</span>
      <span>具体的な解決手順</span>
    </div>
    <div class="step-list" id="solution-step-list"></div>
  `;const k=h.querySelector("#solution-step-list");if(r.steps.forEach((d,w)=>{const S=document.createElement("div");S.className="step-item";let y="";d.command&&(y=`
        <div class="command-box">
          <code class="command-text">${b(d.command)}</code>
          <button type="button" class="command-copy-btn" title="コマンドをコピー">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>コピー</span>
          </button>
        </div>
      `),S.innerHTML=`
      <div class="step-indicator">${b(String(d.step||w+1))}</div>
      <div class="step-body">
        <h2 class="step-title">${b(d.title)}</h2>
        <p class="step-desc">${b(d.detail)}</p>
        ${y}
      </div>
    `;const P=S.querySelector(".command-copy-btn");P&&d.command&&P.addEventListener("click",async()=>{if(!P.disabled){P.disabled=!0;try{await navigator.clipboard.writeText(d.command),I("コマンドをコピーしました")}catch{I("コピーできませんでした")}finally{P.disabled=!1}}}),k.appendChild(S)}),v.appendChild(h),r.cautions&&r.cautions.length>0){const d=document.createElement("section");d.className="solution-section",d.innerHTML=`
      <div class="section-label" style="color: var(--accent-rose);">
        <span class="section-num" style="color: var(--accent-rose);">3</span>
        <span>注意・やってはいけないこと</span>
      </div>
      <div>
        ${r.cautions.map(w=>`
          <div class="caution-box">
            <p class="caution-text">${b(w)}</p>
          </div>
        `).join("")}
      </div>
    `,v.appendChild(d)}const A=document.createElement("section");A.className="solution-section",A.innerHTML=`
    <div class="section-label">
      <span class="section-num">4</span>
      <span>AIに相談する（質問プロンプト自動生成）</span>
    </div>
  `;const T=ft({templates:c||[],onPromptGenerated:l});if(A.appendChild(T),v.appendChild(A),a.length>0){const d=document.createElement("section");d.className="solution-section",d.innerHTML=`
      <div class="section-label">
        <span class="section-num">5</span>
        <span>関連する困りごと</span>
      </div>
      <div class="results-grid" style="grid-template-columns: 1fr; gap: 0.5rem;" id="related-plugin-list"></div>
    `;const w=d.querySelector("#related-plugin-list");a.forEach(S=>{const y=document.createElement("button");y.className="result-card",y.style.padding="0.75rem",y.innerHTML=`
        <div class="card-top">
          <span class="card-category-badge badge-${b(S.metadata.category)}">${b(S.metadata.category)}</span>
        </div>
        <div class="card-title" style="font-size: var(--text-sm);">${b(S.metadata.name)}</div>
        <p class="card-description" style="font-size: var(--text-xs); margin-bottom: 0;">${b(S.metadata.description)}</p>
      `,y.addEventListener("click",()=>o(S.metadata.id)),w.appendChild(y)}),v.appendChild(d)}if(i){const d=document.createElement("section");d.className="solution-section feedback-section";const w=()=>{const S=i.get(p.id),y=S?.helpful===!0,P=S?.helpful===!1;d.innerHTML=`
        <div class="feedback-title">
          この解決策は役に立ちましたか？
        </div>
        <p class="feedback-desc">
          フィードバックを記録して、今後の開発や改善に役立てます。
        </p>
        <div class="feedback-actions">
          <button type="button" class="btn btn-sm feedback-btn ${y?"btn-primary":"btn-secondary"}" id="fb-helpful-btn">
            <span>👍</span>
            <span>${y?"役に立った！":"役に立った"}</span>
          </button>
          <button type="button" class="btn btn-sm feedback-btn ${P?"btn-danger":"btn-secondary"}" id="fb-unhelpful-btn">
            <span>👎</span>
            <span>解決しなかった</span>
          </button>
        </div>
        ${S?`
          <div class="feedback-recorded">
            記録済み（${S.helpful?"👍 役に立った":"👎 解決しなかった"}）
            <button type="button" class="btn btn-ghost btn-sm feedback-clear-btn" id="fb-clear-btn">取り消す</button>
          </div>
        `:""}
      `,d.querySelector("#fb-helpful-btn")?.addEventListener("click",()=>{i.rate(p.id,!0),I("フィードバック（役に立った 👍）を記録しました"),w()}),d.querySelector("#fb-unhelpful-btn")?.addEventListener("click",()=>{i.rate(p.id,!1),I("フィードバック（解決しなかった 👎）を記録しました"),w()}),d.querySelector("#fb-clear-btn")?.addEventListener("click",()=>{i.remove(p.id),I("評価を取り消しました"),w()})};w(),v.appendChild(d)}return v}function bt(t){const{historyStore:e}=t,a=document.createElement("div");a.className="modal-overlay",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","利用履歴"),a.setAttribute("aria-hidden","true"),a.hidden=!0,a.innerHTML=`
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">利用履歴</h2>
        <button type="button" class="btn btn-ghost btn-sm" id="history-modal-close" title="閉じる">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div class="modal-body" id="history-modal-body">
        <!-- タイムラインがここにレンダリングされる -->
      </div>

      <div class="modal-footer">
        <div style="display: flex; gap: 0.4rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="history-export-btn" title="JSON形式でダウンロード">
            エクスポート
          </button>
          <label class="btn btn-secondary btn-sm" style="margin: 0; cursor: pointer;" title="JSONファイルから復元">
            インポート
            <input type="file" id="history-import-input" accept=".json" style="display: none;" />
          </label>
        </div>
        <button type="button" class="btn btn-danger btn-sm" id="history-clear-btn" title="全履歴を消去">
          全消去
        </button>
      </div>
    </div>
  `;const s=a.querySelector("#history-modal-body"),i=a.querySelector("#history-modal-close"),n=a.querySelector("#history-export-btn"),o=a.querySelector("#history-import-input"),l=a.querySelector("#history-clear-btn");let p=null;const r=()=>{a.hidden||(a.classList.remove("active"),a.hidden=!0,a.setAttribute("aria-hidden","true"),p&&typeof p.focus=="function"&&p.focus(),p=null)},c=()=>{p=document.activeElement instanceof HTMLElement?document.activeElement:null,f(),a.hidden=!1,a.setAttribute("aria-hidden","false"),a.classList.add("active"),i.focus()};i.addEventListener("click",r),a.addEventListener("click",g=>{g.target===a&&r()});const v=g=>{try{const h=new Date(g);return`${h.getMonth()+1}/${h.getDate()} ${h.getHours().toString().padStart(2,"0")}:${h.getMinutes().toString().padStart(2,"0")}`}catch{return String(g)}},m=g=>{const h=g.payload&&typeof g.payload=="object"?g.payload:{};switch(g.type){case"search":return{type:"検索",title:`検索: 「${h.query||""}」`};case"view_plugin":return{type:"閲覧",title:`閲覧: ${h.pluginName||h.pluginId||""}`};case"generate_prompt":return{type:"プロンプト",title:`AI相談プロンプト生成 (${h.pluginId||""})`};default:return{type:"操作",title:"操作ログ"}}},f=()=>{const g=e.getLogs();if(g.length===0){s.innerHTML=`
        <div class="empty-results" style="padding: 2.5rem 1rem; border-style: none;">
          <p class="empty-title">履歴はありません</p>
          <p class="empty-desc">検索や解決策の閲覧を行うと、ここに履歴が保存されます。</p>
        </div>
      `;return}const h=document.createElement("div");h.className="history-timeline",g.forEach(k=>{const A=document.createElement("div");A.className="history-item";const T=m(k),d={type:b(T.type),title:b(T.title),timestamp:b(v(k.timestamp))};A.innerHTML=`
        <div class="history-item-left">
          <div style="display: flex; align-items: center; gap: 0.4rem;">
            <span class="history-type-badge">[${d.type}]</span>
            <span class="history-item-meta">${d.timestamp}</span>
          </div>
          <div class="history-item-title">${d.title}</div>
        </div>
        <button type="button" class="history-delete-btn" title="この履歴を削除">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      `,A.querySelector(".history-delete-btn")?.addEventListener("click",w=>{w.stopPropagation(),e.removeLog(k.id),f(),I("履歴を削除しました")}),A.addEventListener("click",()=>{const w=k.payload&&typeof k.payload=="object"?k.payload:{};k.type==="search"&&w.query?(r(),t.onSearchAgain?.(w.query)):w.pluginId&&(r(),t.onNavigateToPlugin?.(w.pluginId))}),h.appendChild(A)}),s.innerHTML="",s.appendChild(h)},u=document.createElement("dialog");return u.className="confirm-dialog",u.setAttribute("aria-labelledby","history-confirm-title"),u.innerHTML=`
    <div class="confirm-dialog-panel">
      <div class="modal-header">
        <h3 class="modal-title" id="history-confirm-title">履歴の全消去</h3>
      </div>
      <div class="modal-body">
        <p class="confirm-dialog-message">すべての利用履歴を消去しますか？（元に戻せません）</p>
      </div>
      <form method="dialog" class="modal-footer confirm-dialog-actions">
        <button type="submit" value="cancel" class="btn btn-secondary btn-sm" autofocus>キャンセル</button>
        <button type="submit" value="confirm" class="btn btn-danger btn-sm" id="history-confirm-ok-btn">すべて消去</button>
      </form>
    </div>
  `,u.addEventListener("click",g=>{g.stopPropagation()}),u.addEventListener("close",()=>{const g=u.returnValue;u.returnValue="",g==="confirm"&&(e.clearLogs(),f(),I("すべての履歴を消去しました"))}),a.appendChild(u),document.addEventListener("keydown",g=>{g.key==="Escape"&&!a.hidden&&!u.open&&(g.preventDefault(),r())}),l.addEventListener("click",()=>{e.getLogs().length!==0&&(u.open||u.showModal())}),n.addEventListener("click",()=>{const g=e.exportLogs(),h=new Blob([g],{type:"application/json"}),k=URL.createObjectURL(h),A=document.createElement("a");A.href=k,A.download=`ai-dev-navigator-history-${Date.now()}.json`,A.click(),window.setTimeout(()=>URL.revokeObjectURL(k),1e3),I("履歴JSONをダウンロードしました")}),o.addEventListener("change",g=>{const h=g.target.files?.[0];if(!h)return;const k=new FileReader;k.onload=A=>{const T=A.target?.result;if(T){const d=e.importLogs(T);f(),d.success?I(`インポート完了: ${d.importedCount}件追加`):I(`インポート失敗: ${d.error||"形式が正しくありません"}`)}o.value=""},k.readAsText(h)}),{element:a,open:c,close:r}}class At{handlers=[];constructor(){window.addEventListener("hashchange",()=>{this.notify()})}parseCurrentRoute(){const e=window.location.hash.slice(1);if(!e||e==="/"||e==="")return{path:"/"};const a=e.match(/^\/plugin\/([^/?]+)/);if(a){let s;try{s=decodeURIComponent(a[1])}catch{return{path:"/"}}return{path:"/plugin",pluginId:s}}return{path:e}}navigate(e){const a=e.startsWith("#")?e:`#${e}`;window.location.hash!==a?window.location.hash=a:this.notify()}onRouteChange(e){return this.handlers.push(e),()=>{this.handlers=this.handlers.filter(a=>a!==e)}}notify(){const e=this.parseCurrentRoute();for(const a of this.handlers)a(e)}init(){this.notify()}}const R=new Q,kt=new te,N=new le,O=new de,Y=new ue,G=new At;ct(R);let j="",E="all";const _=document.getElementById("app");if(!_)throw new Error("Root #app element not found");window.addEventListener("quota-exceeded",()=>{I("保存領域不足のため一部データを保存できませんでした。不要な履歴を削除してください。")});window.addEventListener("storage-corrupted",()=>{I("保存データの読み込みに失敗したため、一部データを初期化しました。")});_.innerHTML="";_.className="app-container";const Z=bt({historyStore:N,onNavigateToPlugin:t=>{G.navigate(`/plugin/${t}`)},onSearchAgain:t=>{j=t,E="all",G.parseCurrentRoute().path==="/"?(x?.setQuery(t),B?.setActive("all"),M({recordHistory:!1})):G.navigate("/")}});document.body.appendChild(Z.element);const wt=dt({onOpenHistory:()=>Z.open(),onNavigateHome:()=>{j="",E="all",x?.clear(),B?.setActive("all"),G.navigate("/")}});_.appendChild(wt);const $=document.createElement("main");$.className="main-content";_.appendChild($);let x=null,B=null;function St(){const t=R.getAll(),e=new Set(O.getAll()),a={all:t.length,favorites:0,error:0,ai:0,git:0,file:0,"dev-support":0};for(const s of t){e.has(s.metadata.id)&&a.favorites++;const i=s.metadata.category;i in a&&a[i]++}return a}function M(t={}){const{resultsGridEl:e,headerInfoEl:a,recordHistory:s=!1}=t,i=e||document.getElementById("results-grid-container"),n=a||document.getElementById("results-count-label");if(!i)return;const o=R.getAll();let l=[];const p=j.trim();if(p){if(l=kt.search(o,{keyword:p,category:E==="favorites"?void 0:E}),E==="favorites"){const r=new Set(O.getAll());l=l.filter(c=>r.has(c.plugin.metadata.id))}if(s){const r=N.getLogs()[0];r&&r.type==="search"&&r.payload.query===p||N.addLog({type:"search",payload:{query:p}})}}else{let r;if(E==="all")r=o;else if(E==="favorites"){const c=new Set(O.getAll());r=o.filter(v=>c.has(v.metadata.id))}else r=R.getByCategory(E);l=r.map(c=>({plugin:c,score:1,matchDetails:[],matchedBeginnerPhrases:[]}))}if(n&&(n.textContent=`${l.length} 件の解決策`),i.innerHTML="",l.length===0){const r=E==="favorites"&&!j.trim();i.innerHTML=`
      <div class="empty-results" style="grid-column: 1 / -1;">
        <div class="empty-icon">${r?"★":"🔍"}</div>
        <h3 class="empty-title">${r?"お気に入りがまだ登録されていません":"該当する解決策が見つかりませんでした"}</h3>
        <p class="empty-desc">
          ${r?"解決ビューの右上にある「お気に入りに追加」を押すと、ここに保存されます。":"検索キーワードを変えるか、上部の「検索のヒント」から初心者フレーズを試してみてください。"}
        </p>
      </div>
    `;return}l.forEach(r=>{const c=yt({result:r,feedbackStore:Y,onSelect:v=>{G.navigate(`/plugin/${v}`)}});i.appendChild(c)})}function Pt(){$.innerHTML="",x=ut({initialQuery:j,onSearch:(a,s=!1)=>{j=a,M({recordHistory:s})}}),$.appendChild(x.element),B=gt({activeCategory:E,counts:St(),onSelectCategory:a=>{E=a,M({recordHistory:!1})}}),$.appendChild(B.element);const t=document.createElement("div");t.className="results-header",t.innerHTML=`
    <span id="results-count-label">読み込み中...</span>
    <span style="font-family: var(--font-mono);">SCORE-BASED RANKING</span>
  `,$.appendChild(t);const e=document.createElement("div");e.className="results-grid",e.id="results-grid-container",$.appendChild(e),M({resultsGridEl:e,headerInfoEl:t.querySelector("#results-count-label"),recordHistory:!1})}function Tt(t){$.innerHTML="";const e=R.getById(t);if(!e){const i=document.createElement("div");i.className="empty-results";const n=document.createElement("h2");n.className="empty-title",n.textContent="プラグインが見つかりません";const o=document.createElement("p");o.className="empty-desc",o.textContent=`指定されたID「${t}」のプラグインは存在しないか、未登録です。`;const l=document.createElement("button");l.className="btn btn-secondary",l.style.marginTop="1rem",l.id="notfound-back-btn",l.textContent="一覧に戻る",l.addEventListener("click",()=>G.navigate("/")),i.appendChild(n),i.appendChild(o),i.appendChild(l),$.appendChild(i);return}N.addLog({type:"view_plugin",payload:{pluginId:e.metadata.id,pluginName:e.metadata.name}});const a=R.getByCategory(e.metadata.category).filter(i=>i.metadata.id!==e.metadata.id).slice(0,3),s=vt({plugin:e,relatedPlugins:a,favoritesStore:O,feedbackStore:Y,onBack:()=>{G.navigate("/")},onSelectPlugin:i=>{G.navigate(`/plugin/${i}`)},onPromptGenerated:i=>{N.addLog({type:"generate_prompt",payload:{pluginId:e.metadata.id,generatedPrompt:i.slice(0,80)}})}});$.appendChild(s)}G.onRouteChange(t=>{x?.destroy(),x=null,window.scrollTo({top:0,behavior:"instant"}),t.path==="/plugin"&&t.pluginId?Tt(t.pluginId):Pt()});G.init();
