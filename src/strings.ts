// Every text of the page: [English, French].
export type Pair = readonly [en: string, fr: string];

export const strings = {
  story: ["Demo steps", "Étapes de la démo"],
  stepMusic: ["Music", "Musique"], stepCall: ["Calls", "Appels"], stepTimer: ["Timer", "Minuteur"], stepFile: ["Files", "Fichiers"], stepEvent: ["Meetings", "Réunions"],
  title: ["Nesos: a live island in your Mac's notch", "Nesos : une île vivante dans l'encoche de ton Mac"],
  description: ["Free and open source Mac app that shows music, calls, timers, downloads and meetings around the notch.", "App Mac gratuite et open source qui affiche musique, appels, minuteurs, téléchargements et rendez-vous autour de l'encoche."],
  skip: ["Skip to the content", "Aller au contenu"],
  menu: ["Main menu", "Menu principal"],
  navFeatures: ["Features", "Fonctions"],
  navInstall: ["Install", "Installer"],
  getShort: ["Download", "Télécharger"],
  get: ["Download for Mac", "Télécharger pour Mac"],
  needs: ["macOS 14 or later, Apple silicon", "macOS 14 ou plus récent, puce Apple"],
  islandLabel: ["Demo of the island, with sample content", "Démo de l'île, avec du contenu d'exemple"],
  back: ["Previous line", "Phrase précédente"], next: ["Next line", "Phrase suivante"],
  pause: ["Pause", "Pause"], play: ["Play", "Lecture"],
  micOn: ["Microphone on", "Micro activé"], micOff: ["Microphone off", "Micro coupé"],
  callName: ["Call", "Appel"],
  mute: ["Mute", "Couper"], unmute: ["Unmute", "Réactiver"],
  timerName: ["Tea", "Thé"], minute: ["+1 min", "+1 min"],
  pauseTimer: ["Pause the timer", "Mettre le minuteur en pause"], resumeTimer: ["Resume the timer", "Reprendre le minuteur"],
  fileGoing: ["Downloading", "Téléchargement"], fileDone: ["Downloaded", "Téléchargé"], again: ["Replay", "Rejouer"],
  eventName: ["Design review", "Revue de design"], eventWhen: ["In 9 min", "Dans 9 min"], eventJoined: ["The real button opens the call", "Le vrai bouton ouvre l'appel"],
  join: ["Join", "Rejoindre"], allow: ["Allow", "Autoriser"], deny: ["Deny", "Refuser"],

  heroTitle: ["Give your notch a job.", "Donne un rôle à ton encoche."],
  heroText: ["Nesos shows what is happening on your Mac around its notch: the song, the call, the timer, the download. Free and open source.", "Nesos affiche autour de l'encoche ce qui se passe sur ton Mac : la musique, l'appel, le minuteur, le téléchargement. Gratuit et open source."],
  musicTitle: ["Follow the song, line by line.", "Suis la chanson, phrase par phrase."],
  musicText: ["The player opens from the notch, with lyrics in time with the track. In Apple Music, you can also save a favourite or fill a playlist.", "Le lecteur s'ouvre depuis l'encoche, avec les paroles en rythme. Dans Apple Music, tu peux aussi ajouter un favori ou remplir une playlist."],
  musicTry: ["The notch above works. Press pause.", "L'encoche en haut fonctionne. Mets sur pause."],
  callTitle: ["Mute yourself from any app.", "Coupe ton micro depuis n'importe quelle app."],
  callText: ["During a call, the notch keeps its length and a mute button in sight. No need to find the right window first.", "Pendant un appel, l'encoche garde sa durée et un bouton micro sous tes yeux. Plus besoin de retrouver la bonne fenêtre."],
  callTry: ["Try the mute button.", "Essaie de couper le micro."],
  timerTitle: ["Start a timer and get back to work.", "Lance un minuteur et reprends ton travail."],
  timerText: ["The time left stays in the notch. If something else needs the space, the timer waits in a bubble beside it.", "Le temps restant s'affiche dans l'encoche. Si autre chose a besoin de la place, le minuteur attend dans une bulle à côté."],
  timerTry: ["Add a minute.", "Ajoute une minute."],
  fileTitle: ["See when your download is ready.", "Vois quand ton téléchargement est prêt."],
  fileText: ["Downloads and AirDrop fill a bar in the island, then you open the file from there. Drop your own files on the notch to keep them within reach.", "Les téléchargements et AirDrop remplissent une barre dans l'île, puis tu ouvres le fichier de là. Dépose tes propres fichiers sur l'encoche pour les garder à portée."],
  fileTry: ["Let it finish, then replay it.", "Laisse-le finir, puis rejoue-le."],
  eventTitle: ["Join the meeting in one click.", "Rejoins la réunion en un clic."],
  eventText: ["Your next event from Calendar appears before it starts, with its Join button.", "Ton prochain rendez-vous du Calendrier apparaît avant de commencer, avec son bouton Rejoindre."],
  eventTry: ["Try the green button.", "Essaie le bouton vert."],

  moreTitle: ["Turn on only what you use.", "Active seulement ce qui te sert."],
  moreText: ["Nesos starts with the essentials. The rest is in Settings, one switch per feature.", "Nesos démarre avec l'essentiel. Le reste est dans les réglages, un interrupteur par fonction."],
  moreTabs: ["Pages of the island", "Pages de l'île"],
  moreNote: ["Captures of the app, with sample content.", "Captures de l'app en anglais, avec du contenu d'exemple. Nesos est aussi en français et en espagnol."],
  lockTitle: ["See the timer without unlocking.", "Vois le minuteur sans déverrouiller."],
  lockText: ["A glass card shows the music, a timer or your next event. You can also stop the notch from opening while the Mac is locked.", "Une carte en verre affiche la musique, un minuteur ou ton prochain rendez-vous. Tu peux aussi empêcher l'encoche de s'ouvrir quand le Mac est verrouillé."],
  lockAlt: ["Illustration of the lock screen: under the clock, a glass card shows a timer, with the player and the calendar beside it", "Illustration de l'écran verrouillé : sous l'heure, une carte en verre affiche un minuteur, avec le lecteur et le calendrier à côté"],
  friendTitle: ["Meet your companion.", "Voici ton compagnon."],
  friendText: ["This little blob lives in the notch and reacts to your music, timers and builds. Its shape comes from its name. It's off until you invite it.", "Cette petite goutte vit dans l'encoche et réagit à ta musique, tes minuteurs et tes builds. Sa forme vient de son nom. Elle reste cachée tant que tu ne l'invites pas."],
  friendName: ["Its name", "Son nom"], friendColor: ["Its colour", "Sa couleur"], blobAlt: ["The companion, drawn from its name", "Le compagnon, dessiné d'après son nom"], hello: ["Hi, I'm {name}", "Salut, moi c'est {name}"],
  black: ["Black", "Noir"], blue: ["Blue", "Bleu"], violet: ["Violet", "Violet"], pink: ["Pink", "Rose"], orange: ["Orange", "Orange"], green: ["Green", "Vert"],
  scriptTitle: ["Send it your own news.", "Envoie-lui tes propres infos."],
  scriptText: ["One command puts a message, a running task or a question in the notch. It also follows your Claude Code sessions.", "Une commande suffit pour mettre un message, une tâche en cours ou une question dans l'encoche. Elle suit aussi tes sessions Claude Code."],
  runNotify: ["Show the message", "Voir le message"], runRun: ["Show the task", "Voir la tâche"], runAsk: ["Show the question", "Voir la question"],
  runHint: ["Pick a command and watch the notch.", "Choisis une commande et regarde l'encoche."],
  doneNotify: ["The message stays 5 seconds, or as long as you ask.", "Le message reste 5 secondes, ou la durée de ton choix."],
  doingRun: ["The task stays in the notch while the command runs.", "La tâche reste dans l'encoche tant que la commande tourne."],
  doneRun: ["Finished: the notch says whether it worked. This one is an example.", "Terminé : l'encoche dit si ça a marché. Ici, c'est un exemple."],
  doingAsk: ["The script waits for your answer in the notch.", "Le script attend ta réponse dans l'encoche."],
  allowed: ["Allowed: the command exits with 0.", "Autorisé : la commande renvoie 0."], denied: ["Denied: the command exits with 1.", "Refusé : la commande renvoie 1."],
  widgetText: ["Prefer something ready to use? Install weather, Docker, crypto or GitHub widgets from Settings.", "Tu préfères du tout prêt ? Installe les widgets météo, Docker, crypto ou GitHub depuis les réglages."],
  widgetLink: ["Browse the widgets", "Voir les widgets"],

  privacyTitle: ["What stays on your Mac, and what leaves it.", "Ce qui reste sur ton Mac, et ce qui en sort."],
  p1: ["Stays: your activity", "Reste : ton activité"], p1text: ["Messages, calendar, files and clipboard are read on the Mac and are not sent anywhere. There is no account.", "Messages, calendrier, fichiers et presse-papiers sont lus sur le Mac et ne sont envoyés nulle part. Il n'y a pas de compte."],
  p2: ["Leaves: lyrics lookups", "Sort : la recherche de paroles"], p2text: ["The title, artist, album and length of the track go to lrclib.net. You can turn lyrics off.", "Le titre, l'artiste, l'album et la durée du morceau vont à lrclib.net. Tu peux désactiver les paroles."],
  p3: ["Leaves: requests to GitHub", "Sort : les demandes à GitHub"], p3text: ["For updates, the widget list and the builds you follow. You can turn these off too. A widget you install also contacts the sites it lists.", "Pour les mises à jour, la liste des widgets et les builds que tu suis. Tu peux aussi les désactiver. Un widget que tu installes contacte en plus les sites qu'il annonce."],

  installTitle: ["Install it in three steps.", "Installe-le en trois étapes."],
  i1: ["Move it to Applications", "Mets-le dans Applications"], i1text: ["Open the .dmg you downloaded and drag Nesos to the Applications folder.", "Ouvre le .dmg téléchargé et glisse Nesos dans le dossier Applications."],
  i2: ["Allow the first launch", "Autorise le premier lancement"], i2text: ["Apple has not notarized Nesos yet, so macOS blocks it once. Open System Settings, then Privacy & Security, and click Open Anyway.", "Nesos n'est pas encore notarisé par Apple, donc macOS le bloque une fois. Ouvre Réglages Système, puis Confidentialité et sécurité, et clique sur Ouvrir quand même."],
  i3: ["Choose what it shows", "Choisis ce qu'il affiche"], i3text: ["A short welcome window helps you pick the look, the companion and the features.", "Une courte fenêtre de bienvenue t'aide à choisir l'apparence, le compagnon et les fonctions."],

  faqTitle: ["Before you install.", "Avant d'installer."],
  endTitle: ["The space is already there. Use it.", "La place est déjà\u00a0là. Profites-en."],
  links: ["Project links", "Liens du projet"], source: ["Source code", "Code source"], docs: ["Documentation", "Documentation"], report: ["Report a bug", "Signaler un bug"],
  legal: ["Nesos is free software under the GPL-3.0 license. It is not affiliated with Apple. Song, people and files on this page are made up.", "Nesos est un logiciel libre sous licence GPL-3.0. Il n'est pas affilié à Apple. La chanson, les personnes et les fichiers de cette page sont inventés."],
} satisfies Record<string, Pair>;

export const lyrics = [
  ["Streetlights fold into the sea", "Radio low, just you and me", "We don't need to know the way", "Night will drive us into day"],
  ["Les lampadaires glissent vers la mer", "La radio tout bas, la route claire", "Pas besoin de savoir où l'on va", "La nuit nous conduit pas à pas"],
];

export const pages: { id: string; height: number; name: Pair; alt: Pair }[] = [
  { id: "volume", height: 326, name: ["Sound output", "Sortie audio"], alt: ["A volume slider at 60 %, and buttons for the speakers, headphones and display", "Un curseur de volume à 60 %, et des boutons pour les haut-parleurs, le casque et l'écran"] },
  { id: "airpods", height: 254, name: ["Bluetooth", "Bluetooth"], alt: ["AirPods Pro connected, with the charge of each bud and of the case", "AirPods Pro connectés, avec la charge de chaque écouteur et du boîtier"] },
  { id: "battery", height: 254, name: ["Battery", "Batterie"], alt: ["Low battery, 14 %, about 37 minutes left", "Batterie faible, 14 %, environ 37 minutes restantes"] },
  { id: "agenda", height: 372, name: ["Calendar", "Calendrier"], alt: ["Today's and tomorrow's events, with a Join button", "Les rendez-vous d'aujourd'hui et de demain, avec un bouton Rejoindre"] },
  { id: "stats", height: 418, name: ["Mac activity", "Activité du Mac"], alt: ["Four cards: processor, memory, network and disk", "Quatre cartes : processeur, mémoire, réseau et disque"] },
  { id: "drives", height: 314, name: ["Drives", "Disques"], alt: ["Two drives with their free space, and a button to eject", "Deux disques avec leur espace libre, et un bouton pour éjecter"] },
  { id: "toolbox", height: 418, name: ["Toolbox", "Boîte à outils"], alt: ["Three tools: stay awake, pick a colour, clean the keyboard", "Trois outils : rester éveillé, choisir une couleur, nettoyer le clavier"] },
];

// [text](url) becomes a link.
export const faq: { question: Pair; answer: Pair }[] = [
  { question: ["Is it really free?", "C'est vraiment gratuit ?"], answer: ["Yes. There is no paid version and no account. The code is public under the GPL-3.0 license.", "Oui. Il n'y a ni version payante ni compte. Le code est public, sous licence GPL-3.0."] },
  { question: ["Does it work on a Mac without a notch?", "Ça marche sur un Mac sans encoche ?"], answer: ["Yes. The island then floats under the menu bar.", "Oui. L'île flotte alors sous la barre des menus."] },
  { question: ["Can I use it on an Intel Mac?", "Je peux l'utiliser sur un Mac Intel ?"], answer: ["Not with the download: it is built for Apple silicon only.", "Pas avec le téléchargement : il est prévu seulement pour les puces Apple."] },
  { question: ["Why does macOS block the first launch?", "Pourquoi macOS bloque le premier lancement ?"], answer: ["Apple checks apps from paying developers and Nesos hasn't been through that yet. Click Open Anyway in System Settings, under Privacy & Security. If you'd rather check first, you can read the code and build the app yourself.", "Apple vérifie les apps des développeurs qui paient pour ça, et Nesos n'est pas encore passé par là. Clique sur Ouvrir quand même dans Réglages Système, sous Confidentialité et sécurité. Si tu préfères vérifier avant, tu peux lire le code et construire l'app toi-même."] },
  { question: ["Which permissions does it need?", "Quelles autorisations faut-il ?"], answer: ["None to start. Some features ask for one: Messages and Focus need Full Disk Access, and replacing the macOS volume indicator needs Accessibility. Without it, that feature simply stays quiet.", "Aucune pour commencer. Certaines fonctions en demandent une : Messages et Concentration ont besoin de l'accès complet au disque, et remplacer l'indicateur de volume de macOS demande l'accessibilité. Sans elle, la fonction reste simplement silencieuse."] },
  { question: ["Does it work with Spotify or YouTube?", "Ça marche avec Spotify ou YouTube ?"], answer: ["The player follows whatever macOS says is playing, including a video in the browser. Favourites and playlists work with Apple Music only.", "Le lecteur suit ce que macOS indique comme lecture en cours, y compris une vidéo dans le navigateur. Les favoris et les playlists marchent seulement avec Apple Music."] },
  { question: ["How do I update it?", "Comment le mettre à jour ?"], answer: ["Open Settings, then Updates, and click Update. Nesos tells you when a new version is out.", "Ouvre Réglages, puis Mises à jour, et clique sur Mettre à jour. Nesos te prévient quand une nouvelle version sort."] },
  { question: ["Can I add my own feature?", "Je peux ajouter ma propre fonction ?"], answer: ["Yes. A widget is a script in any language that prints JSON. For more, [the guide](https://github.com/0xS4cha/nesos/blob/main/docs/adding-a-feature.md) shows how to add a feature in Swift.", "Oui. Un widget est un script, dans n'importe quel langage, qui affiche du JSON. Pour aller plus loin, [le guide](https://github.com/0xS4cha/nesos/blob/main/docs/adding-a-feature.md) (en anglais) montre comment ajouter une fonction en Swift."] },
];

export const colors = { black: "#000000", blue: "#5cadfc", violet: "#9e9cff", pink: "#f58fb8", orange: "#faa652", green: "#4fc994" };
export type ColorName = keyof typeof colors;
