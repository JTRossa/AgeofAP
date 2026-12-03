# Baghdad music: maqam Hijaz on D, oud-style plucks, ney flute, darbuka (maqsum rhythm). Run: python3 compose_music_baghdad.py intro|walk
import sys, os
sys.argv = [sys.argv[0], 'none'] + sys.argv[1:]
exec(open(os.path.join(os.path.dirname(__file__), '_synth_baghdad.py')).read())
