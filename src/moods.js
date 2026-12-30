import alps from 'madness-classics/moods/alps';
import egypt from 'madness-classics/moods/egypt';
import london from 'madness-classics/moods/london';
import newyork from 'madness-classics/moods/newyork';
import paris from 'madness-classics/moods/paris';
import rio from 'madness-classics/moods/rio';
import spain from 'madness-classics/moods/spain';
import sydney from 'madness-classics/moods/sydney';
import tokyo from 'madness-classics/moods/tokyo';
import venice from 'madness-classics/moods/venice';

/**
 * Each stop's mood, in the order of the tour (`venues/index.js`): its
 * light, its sky and reflections, the film it is shot on, its weather and
 * its band. The moods are the engine's, made from the stops' looks.
 */
export const MOODS = [london, paris, venice, alps, spain, egypt, tokyo, rio, sydney, newyork];
