<p align="center">
  <a href="https://vaanisetu.mohak.codes"><img src="docs/bridge.svg" width="100%" alt="A handwritten prescription line, one tablet once a week on Sunday, crosses a bridge of sound and comes out spoken in seven languages."></a>
</p>

<h1 align="center">वाणी सेतु · VaaniSetu</h1>

<p align="center"><b>Most paper assumes you can read it. This doesn’t.</b></p>

<p align="center">Photograph a prescription, a bill, a notice or a form.<br>Hear what it says, and what you have to do, in your own language.</p>

<p align="center"><a href="https://vaanisetu.mohak.codes"><b>Try it with a sample document →</b></a></p>

---

### One tablet, once a week

That is line three of the sample prescription. The other two medicines on the page are taken every day; this one is not. Miss that, and the paper has failed at its only job.

Here is what VaaniSetu said when it was handed that same photo seven times:

| | |
|:--|:--|
| **English** | …to be taken **once a week on Sunday** for 8 weeks. |
| **हिन्दी** | …जिसे **हफ्ते में एक बार रविवार को** 8 हफ़्तों तक लेना है। |
| **Español** | …una pastilla **una vez por semana los domingos** durante 8 semanas. |
| **Français** | …un comprimé **une fois par semaine le dimanche** pendant 8 semaines. |
| **Deutsch** | …**einmal pro Woche am Sonntag** für 8 Wochen. |
| **日本語** | …**毎週日曜日に**1錠8週間分飲むように指示されています。 |
| **العربية** | …قرص واحد **مرة في الأسبوع يوم الأحد** لمدة ثمانية أسابيع. |

These are its real answers, each spoken by a voice made for that language.

![An English exam notice on the left. On the right, its explanation in Hindi, playing aloud, with the key points and the two things the student has to do.](docs/reading.webp)

### Crossing the bridge

> **1 · The photo leaves your phone.** It is shrunk in the browser and sent straight to a private store, using a private link that expires in five minutes.
>
> **2 · Is there anything to read?** Cloud Vision looks for text first. A blurry photo stops here and says so.
>
> **3 · What does it mean?** Gemini reads the page and explains it the way a patient relative would: what this is, what matters, what to do and by when. It is told never to add anything the page doesn’t say.
>
> **4 · Say it.** A neural voice reads the explanation aloud.

About eight seconds, end to end.

### What happens to your photo

A prescription is a private thing, so:

- **Nobody else sees it.** There are no accounts. Your browser makes up a random key, and only that key can list what you’ve had read.
- **It doesn’t stay.** Your list empties after a day. Photos, recordings and text are deleted automatically within two.
- **It does travel.** Google Cloud’s AI services have to read it to explain it. Cover anything you would rather they didn’t.

The public site reads 60 documents a day, 10 per browser, because each one costs a little money.

### When not to trust it

It is a reader, not a doctor, a lawyer or a bank. Handwriting can fool it. An early version read a rupee bill aloud in Spanish as *pesos*; it is now told to keep the currency on the page, but that is the sort of mistake to listen for. For anything that matters, have someone check.

<br>

<details>
<summary><b>For developers: how it’s built</b></summary>

<br>

![Block diagram](report/block-diagram.png)

Google Cloud, with nothing running when nobody is using it: API Gateway in front of one Cloud Run function, Cloud Storage for photos and audio, Firestore for the history, Vertex AI, Cloud Vision and Text-to-Speech. Each part has its own identity with only the permissions it needs. The site is plain HTML, CSS and JavaScript on Firebase Hosting (it was on Cloud Storage when the report and the diagram were made).

It was built on AWS first and then moved; that version is tagged [`aws-final`](https://github.com/17mohak/vaanisetu/tree/aws-final).

| Path | |
|---|---|
| `backend/main.py` | The whole service: `/upload-url`, `/process`, `/history` |
| `frontend/` | The site and the three fictional sample documents |
| `infra/deploy.sh` | Sets up everything, and is safe to run again |
| `infra/bench_models.sh` | Compares Gemini models on the real prompt |
| `report/`, `deliverables/` | The college report and slides (CAP 303, Cloud Application Development) |

</details>

<details>
<summary><b>For developers: run your own</b></summary>

<br>

In [Google Cloud Shell](https://shell.cloud.google.com), with billing or the free trial active:

```bash
git clone https://github.com/17mohak/vaanisetu && cd vaanisetu
SITE=https://<your-site>.web.app bash infra/deploy.sh
npx firebase-tools deploy --only hosting --project <firebase project>
```

`SITE` is the only address allowed to call the API. `PROJECT=<id>` targets an existing Google Cloud project; without it, your current one is used. Put your own site name in `firebase.json`. The script also sets a small budget alert. `DAILY_LIMIT` and `SESSION_DAILY_LIMIT` on the function change the caps.

</details>

<br>

<p align="center"><sub><i>vaani</i>, voice · <i>setu</i>, bridge · made by <a href="https://mohak.codes">Mohak Mandwani</a></sub></p>
