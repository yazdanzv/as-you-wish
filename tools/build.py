"""Packs src/ and fonts/ into one file, play.html, that opens with a double click."""
import base64,pathlib
r=pathlib.Path(__file__).resolve().parent.parent
F=dict(Jacques='JacquesFrancois-Regular',Reenie='ReenieBeanie',Pinyon='PinyonScript-Regular',Aurore='LaBelleAurore',Haviland='MrDeHaviland-Regular',Cedar='Cedarville-Cursive',Sue='SueEllenFrancisco-Regular',Rouge='RougeScript-Regular',Zeyada='Zeyada',Dawning='DawningofaNewDay')
ff=''.join("@font-face{font-family:%s;src:url(data:font/ttf;base64,%s)}"%(k,base64.b64encode((r/'fonts'/(v+'.ttf')).read_bytes()).decode()) for k,v in F.items())
js='\n'.join((r/'src'/f).read_text() for f in ['art.js','data.js','flood.js','scenes.js','main.js'])
h=(r/'src/index.html').read_text().replace('/*FONTS*/',ff).replace('/*CSS*/',(r/'src/style.css').read_text()).replace('/*JS*/',js)
(r/'play.html').write_text(h);print(len(h)//1024,'KB')

order=['art.js','scenes.js','ideas/rules.js','ideas/common.js','ideas/lamp.js','ideas/crowd.js','ideas/bird.js','ideas/orders.js']
j='\n'.join((r/'src'/f).read_text() for f in order)
o=(r/'src/ideas/index.html').read_text().replace('/*FONTS*/',ff.split('}')[0]+'}').replace('/*JS*/',j)
(r/'ideas.html').write_text(o);print('ideas.html',len(o)//1024,'KB')

art=(r/'src/art.js').read_text().split('\n')
i=next(i for i,l in enumerate(art) if l.startswith('const INK='));art[i]=(r/'src/wish/palette.js').read_text().strip()
w='\n'.join(['\n'.join(art)]+[(r/'src'/f).read_text() for f in ['wish/state.js','wish/rules.js','wish/cast.js','wish/scenes.js','wish/main.js','wish/intro.js']])
o=(r/'src/wish/index.html').read_text().replace('/*FONTS*/',ff.split('}')[0]+'}').replace('/*JS*/',w)
(r/'as-you-wish.html').write_text(o);print('as-you-wish.html',len(o)//1024,'KB')
