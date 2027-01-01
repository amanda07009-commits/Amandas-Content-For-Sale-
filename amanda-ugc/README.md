# Amanda Marsh: UGC portfolio

The client-facing site: six video styles, projects, ways to work, and a message builder.
The travel site is kept separately in `../amanda-marsh`.

- `work.js`: every video, photo, project, stop and contact detail. The only file to edit for content.
- `media/`: real videos (MP4, vertical 1080x1920, ideally under 15 MB) and photos (JPG, about 2000px).
- `art.js`: drawings standing in until every clip has a `src`.
- Each video has three files: the full clip, a 5-second silent `-loop.mp4` preview and a `.jpg` cover. Clips with third-party music are exported silent; spoken clips are levelled to about -18 LUFS.
- `SITE.showDog: false` removes every mention of the dog.

Each project opens with one vertical video; extra photos or clips in `frames` appear below it.
To host it, publish the `amanda-ugc` folder as the site's root.
