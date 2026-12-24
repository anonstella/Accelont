# Acceleront's Changelog

Current project: 1.1c@rc-nightly

Changelog are arranged from latest to oldest. This will be updated every major commits (minor commit will not count, basically).

## Version number classification

Version number will be distinguished as follows:

**Ver. 1.0a-z** - normal build, where a-z is build order (a is first, z is last)

### Conventional builds (basically not used at all in this project)

**@canary** - Experimental builds <br/>
**@nightly** - Frequent development builds <br/>
**@dev** - General development builds <br/>
**@alpha** - Early builds (not meant for main use) <br/>
**@beta** - "Less" early builds (also not meant for main use) <br/>
**@rc** - Release candidate <br/>
**@legacy** - Older builds, for compatibility <br/>

### Custom builds (used, not-so frequently)

**@hectare** - Ultimate barebone <br/>
**@mid** - Not bad, but also not good <br/>
**@fanfare** - Dev's favourite build <br/>
**@hellfire** - Dev's **not** favourite build <br/>
**@rev-...** - Revolution build <br/>

Otherwise if there's no custom builds or conventional builds, then it's a normal build!

## Ver. 1.1c@rc-nightly

24 December, 2026
<br/>

Brief description: Added responsive web elements (mobiles won't struggle no more!).

TLDR: Last update before hackclub submission.

- Added UI responsive layout (Very early, so expect glitches: mobile, tablet, displays that can't go big)
- UI redesign **actually** completed (everything doesn't look bland, like actually)
- Wrote a README
- Added Drag and Drop mode!
- Added CD overlay!
- A bit more UI redesign on buttons hover (for the 3 modes: cd, vinyl, and cassette)

## Ver. 1.1b@nightly

23 December, 2026
<br/>

Brief description: Fixed the bad website design and also some stuffs.

- Fixed more issues such as:
  - Duration on load not working (before, every time you load a page, the overall duration of a music is 0:00)
  - Song index jumps back to the first song even if the song is on other index far from 1st
- UI redesign completed (everything doesn't look bland, basically)
- Added live time

## Ver. 1.1a@rev

22 December, 2026
<br/>

Brief description: A lot has changed actually.

- Fixed the following issues:
  - Play button tweaking after a song finishes
  - UI element clipping when play button is unsync to it
  - Play button's state broken
- Added localStorage for keeping yet another persistent information (for volumes and track id)
- Retired the old UI
- Revamped the entire UI (50% done)

## Ver. 1.0c@fanfare

21 December, 2026
<br/>

Brief description: Slightly a bit more improvement!

- Added music quirks (previous song, next song button)
- Added a working music duration updater
- Fixed the progress bar so now it actually moves alongside the music progress
- Added volume bar
- Autoplay implemented

## Ver. 1.0b

20 December, 2026
<br/>

Brief description: A substantial improvement to ver. 1.0a

- Implemented basic music functionality
- Implemented cassettes and vinyl player UI [!Unstable]
- Implemented IndexedDB functionality for persistent storage for the music list

## Ver. 1.0a

19 December, 2026
<br/>

Brief description: This is a very barebone build of the player.

- Created basic web UI
- Design done (Check the GitHub's README.md for more information)
- Assets designed
