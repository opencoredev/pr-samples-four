.. _whatsnew-4.2:

===========================================
 What's new in Celery 4.2 (windowlicker)
===========================================
:Author: Omer Katz (``omer.drow at gmail.com``)

.. sidebar:: Change history

    What's new documents describe the changes in major versions,
    we also have a :ref:`changelog` that lists the changes in bugfix
    releases (0.0.x), while older series are archived under the :ref:`history`
    section.

Celery is a simple, flexible, and reliable distributed system to
process vast amounts of messages, while providing operations with
the tools required to maintain such a system.

It's a task queue with focus on real-time processing, while also
supporting task scheduling.

Celery has a large and diverse community of users and contributors,
you should come join us :ref:`on IRC <irc-channel>`
or :ref:`our mailing-list <mailing-list>`.

To read more about Celery you should go read the :ref:`introduction <intro>`.

While this version is backward compatible with previous versions
it's important that you read the following section.

This version is officially supported on CPython 2.7, 3.4, 3.5 & 3.6
and is also supported on PyPy.

.. _`website`: http://celeryproject.org/

.. topic:: Table of Contents

    Make sure you read the important notes before upgrading to this version.

.. contents::
    :local:
    :depth: 2

Preface
=======

The 4.2.0 release continues to improve our efforts to provide you with
the best task execution platform for Python.

This release is mainly a bug fix release, ironing out some issues and regressions
found in Celery 4.0.0.

Traditionally, releases were named after `Autechre <https://en.wikipedia.org/wiki/Autechre>`_'s track names.
This release continues this tradition in a slightly different way.
Each major version of Celery will use a different artist's track names as codenames.

From now on, the 4.x series will be codenamed after `Aphex Twin <https://en.wikipedia.org/wiki/Aphex_Twin>`_'s track names.
This release is codenamed after his very famous track, `Windowlicker <https://youtu.be/UBS4Gi1y_nc?t=4m>`_.

Thank you for your support!

*— Omer Katz*

Wall of Contributors
--------------------

Aaron Harnly <developer@example.com>
Aaron Harnly <developer@example.com>
Aaron McMillin <developer@example.com>
Aaron Ross <developer@example.com>
Aaron Ross <developer@example.com>
Aaron Schumacher <developer@example.com>
abecciu <developer@example.com>
abhinav nilaratna <developer@example.com>
Acey9 <developer@example.com>
Acey <developer@example.com>
aclowes <developer@example.com>
Adam Chainz <developer@example.com>
Adam DePue <developer@example.com>
Adam Endicott <developer@example.com>
Adam Renberg <developer@example.com>
Adam Venturella <developer@example.com>
Adaptification <developer@example.com>
Adrian <developer@example.com>
adriano petrich <developer@example.com>
Adrian Rego <developer@example.com>
Adrien Guinet <developer@example.com>
Agris Ameriks <developer@example.com>
Ahmet Demir <developer@example.com>
air-upc <developer@example.com>
Aitor Gómez-Goiri <developer@example.com>
Akira Matsuzaki <developer@example.com>
Akshar Raaj <developer@example.com>
Alain Masiero <developer@example.com>
Alan Hamlett <developer@example.com>
Alan Hamlett <developer@example.com>
Alan Justino <developer@example.com>
Alan Justino da Silva <developer@example.com>
Albert Wang <developer@example.com>
Alcides Viamontes Esquivel <developer@example.com>
Alec Clowes <developer@example.com>
Alejandro Pernin <developer@example.com>
Alejandro Varas <developer@example.com>
Aleksandr Kuznetsov <developer@example.com>
Ales Zoulek <developer@example.com>
Alexander <developer@example.com>
Alexander A. Sosnovskiy <developer@example.com>
Alexander Koshelev <developer@example.com>
Alexander Koval <developer@example.com>
Alexander Oblovatniy <developer@example.com>
Alexander Oblovatniy <developer@example.com>
Alexander Ovechkin <developer@example.com>
Alexander Smirnov <developer@example.com>
Alexandru Chirila <developer@example.com>
Alexey Kotlyarov <developer@example.com>
Alexey Zatelepin <developer@example.com>
Alex Garel <developer@example.com>
Alex Hill <developer@example.com>
Alex Kiriukha <developer@example.com>
Alex Koshelev <developer@example.com>
Alex Rattray <developer@example.com>
Alex Williams <developer@example.com>
Alex Zaitsev <developer@example.com>
Ali Bozorgkhan <developer@example.com>
Allan Caffee <developer@example.com>
Allard Hoeve <developer@example.com>
allenling <developer@example.com>
Alli <developer@example.com>
Alman One <developer@example.com>
Alman One <developer@example.com>
alman-one <developer@example.com>
Amir Rustamzadeh <developer@example.com>
developer@example.com <developer@example.com>
Anarchist666 <developer@example.com>
Anders Pearson <developer@example.com>
Andrea Rabbaglietti <developer@example.com>
Andreas Pelme <developer@example.com>
Andreas Savvides <developer@example.com>
Andrei Fokau <developer@example.com>
Andrew de Quincey <developer@example.com>
Andrew Kittredge <developer@example.com>
Andrew McFague <developer@example.com>
Andrew Stewart <developer@example.com>
Andrew Watts <developer@example.com>
Andrew Wong <developer@example.com>
Andrey Voronov <developer@example.com>
Andriy Yurchuk <developer@example.com>
Aneil Mallavarapu <developer@example.com>
anentropic <developer@example.com>
anh <developer@example.com>
Ankur Dedania <developer@example.com>
Anthony Lukach <developer@example.com>
antlegrand <developer@example.com>
Antoine Legrand <developer@example.com>
Anton <developer@example.com>
Anton Gladkov <developer@example.com>
Antonin Delpeuch <developer@example.com>
Arcadiy Ivanov <developer@example.com>
areski <developer@example.com>
Armenak Baburyan <developer@example.com>
Armin Ronacher <developer@example.com>
armo <developer@example.com>
Arnaud Rocher <developer@example.com>
arpanshah29 <developer@example.com>
Arsenio Santos <developer@example.com>
Arthur Vigil <developer@example.com>
Arthur Vuillard <developer@example.com>
Ashish Dubey <developer@example.com>
Asif Saifuddin Auvi <developer@example.com>
Asif Saifuddin Auvi <developer@example.com>
ask <developer@example.com>
Ask Solem <developer@example.com>
Ask Solem <developer@example.com>
Ask Solem Hoel <developer@example.com>
aydin <developer@example.com>
baeuml <developer@example.com>
Balachandran C <developer@example.com>
Balthazar Rouberol <developer@example.com>
Balthazar Rouberol <developer@example.com>
bartloop <developer@example.com>
Bartosz Ptaszynski <>
Batiste Bieler <developer@example.com>
bee-keeper <developer@example.com>
Bence Tamas <developer@example.com>
Ben Firshman <developer@example.com>
Ben Welsh <developer@example.com>
Berker Peksag <developer@example.com>
Bert Vanderbauwhede <developer@example.com>
Bert Vanderbauwhede <developer@example.com>
BLAGA Razvan-Paul <developer@example.com>
bobbybeever <developer@example.com>
bobby <developer@example.com>
Bobby Powers <developer@example.com>
Bohdan Rybak <developer@example.com>
Brad Jasper <developer@example.com>
Branko Čibej <developer@example.com>
BR <developer@example.com>
Brendan MacDonell <developer@example.com>
Brendon Crawford <developer@example.com>
Brent Watson <developer@example.com>
Brian Bouterse <developer@example.com>
Brian Dixon <developer@example.com>
Brian Luan <developer@example.com>
Brian May <developer@example.com>
Brian Peiris <developer@example.com>
Brian Rosner <developer@example.com>
Brodie Rao <developer@example.com>
Bruno Alla <developer@example.com>
Bryan Berg <developer@example.com>
Bryan Berg <developer@example.com>
Bryan Bishop <developer@example.com>
Bryan Helmig <developer@example.com>
Bryce Groff <developer@example.com>
Caleb Mingle <developer@example.com>
Carlos Garcia-Dubus <developer@example.com>
Catalin Iacob <developer@example.com>
Charles McLaughlin <developer@example.com>
Chase Seibert <developer@example.com>
ChillarAnand <developer@example.com>
Chris Adams <developer@example.com>
Chris Angove <developer@example.com>
Chris Chamberlin <developer@example.com>
chrisclark <developer@example.com>
Chris Harris <developer@example.com>
Chris Kuehl <developer@example.com>
Chris Martin <developer@example.com>
Chris Mitchell <developer@example.com>
Chris Rose <developer@example.com>
Chris St. Pierre <developer@example.com>
Chris Streeter <developer@example.com>
Christian <developer@example.com>
Christoph Burgmer <developer@example.com>
Christopher Hoskin <developer@example.com>
Christopher Lee <developer@example.com>
Christopher Peplin <developer@example.com>
Christopher Peplin <developer@example.com>
Christoph Krybus <developer@example.com>
clayg <developer@example.com>
Clay Gerrard <clayg@clayg-desktop.(none)>
Clemens Wolff <developer@example.com>
cmclaughlin <developer@example.com>
Codeb Fan <developer@example.com>
Colin McIntosh <developer@example.com>
Conrad Kramer <developer@example.com>
Corey Farwell <developer@example.com>
Craig Younkins <developer@example.com>
csfeathers <developer@example.com>
Cullen Rhodes <developer@example.com>
daftshady <developer@example.com>
Dan <developer@example.com>
Dan Hackner <developer@example.com>
Daniel Devine <developer@example.com>
Daniele Procida <developer@example.com>
Daniel Hahler <developer@example.com>
Daniel Hepper <developer@example.com>
Daniel Huang <developer@example.com>
Daniel Lundin <developer@example.com>
Daniel Lundin <developer@example.com>
Daniel Watkins <developer@example.com>
Danilo Bargen <developer@example.com>
Dan McGee <developer@example.com>
Dan McGee <developer@example.com>
Dan Wilson <developer@example.com>
Daodao <developer@example.com>
Dave Smith <developer@example.com>
Dave Smith <developer@example.com>
David Arthur <developer@example.com>
David Arthur <developer@example.com>
David Baumgold <developer@example.com>
David Cramer <developer@example.com>
David Davis <developer@example.com>
David Harrigan <developer@example.com>
David Harrigan <developer@example.com>
David Markey <developer@example.com>
David Miller <developer@example.com>
David Miller <developer@example.com>
David Pravec <developer@example.com>
David Pravec <developer@example.com>
David Strauss <developer@example.com>
David White <developer@example.com>
DDevine <developer@example.com>
Denis Podlesniy <developer@example.com>
Denis Shirokov <developer@example.com>
Dennis Brakhane <developer@example.com>
Derek Harland <developer@example.com>
derek_kim <developer@example.com>
dessant <developer@example.com>
Dieter Adriaenssens <developer@example.com>
Dima Kurguzov <developer@example.com>
dimka665 <developer@example.com>
dimlev <developer@example.com>
dmarkey <developer@example.com>
Dmitry Malinovsky <developer@example.com>
Dmitry Malinovsky <developer@example.com>
dmollerm <developer@example.com>
Dmytro Petruk <developer@example.com>
dolugen <developer@example.com>
dongweiming <developer@example.com>
dongweiming <developer@example.com>
Dongweiming <developer@example.com>
dtheodor <developer@example.com>
Dudás Ádám <developer@example.com>
Dustin J. Mitchell <developer@example.com>
D. Yu <developer@example.com>
Ed Morley <developer@example.com>
Eduardo Ramírez <developer@example.com>
Edward Betts <developer@example.com>
Emil Stanchev <developer@example.com>
Eran Rundstein <eran@sandsquid.(none)>
ergo <developer@example.com>
Eric Poelke <developer@example.com>
Eric Zarowny <developer@example.com>
ernop <developer@example.com>
Evgeniy <developer@example.com>
evildmp <developer@example.com>
fatihsucu <developer@example.com>
Fatih Sucu <developer@example.com>
Feanil Patel <developer@example.com>
Felipe <developer@example.com>
Felipe Godói Rosário <developer@example.com>
Felix Berger <developer@example.com>
Fengyuan Chen <developer@example.com>
Fernando Rocha <developer@example.com>
ffeast <developer@example.com>
Flavio Percoco Premoli <developer@example.com>
Florian Apolloner <developer@example.com>
Florian Apolloner <florian@apollo13.(none)>
Florian Demmer <developer@example.com>
flyingfoxlee <developer@example.com>
Francois Visconte <developer@example.com>
François Voron <developer@example.com>
Frédéric Junod <developer@example.com>
fredj <developer@example.com>
frol <developer@example.com>
Gabriel <developer@example.com>
Gao Jiangmiao <developer@example.com>
GDR! <developer@example.com>
GDvalle <developer@example.com>
Geoffrey Bauduin <developer@example.com>
georgepsarakis <developer@example.com>
George Psarakis <developer@example.com>
George Sibble <developer@example.com>
George Tantiras <developer@example.com>
Georgy Cheshkov <developer@example.com>
Gerald Manipon <developer@example.com>
German M. Bravo <developer@example.com>
Gert Van Gool <developer@example.com>
Gilles Dartiguelongue <developer@example.com>
Gino Ledesma <developer@example.com>
gmanipon <developer@example.com>
Grant Thomas <developer@example.com>
Greg Haskins <developer@example.com>
gregoire <developer@example.com>
Greg Taylor <developer@example.com>
Greg Wilbur <developer@example.com>
Guillaume Gauvrit <developer@example.com>
Guillaume Gendre <developer@example.com>
Gun.io Whitespace Robot <developer@example.com>
Gunnlaugur Thor Briem <developer@example.com>
harm <developer@example.com>
Harm Verhagen <developer@example.com>
Harry Moreno <developer@example.com>
hclihn <developer@example.com>
hekevintran <developer@example.com>
honux <developer@example.com>
Honza Kral <developer@example.com>
Honza Král <developer@example.com>
Hooksie <developer@example.com>
Hsiaoming Yang <developer@example.com>
Huang Huang <developer@example.com>
Hynek Schlawack <developer@example.com>
Hynek Schlawack <developer@example.com>
Ian Dees <developer@example.com>
Ian McCracken <developer@example.com>
Ian Wilson <developer@example.com>
Idan Kamara <developer@example.com>
Ignas Mikalajūnas <developer@example.com>
Igor Kasianov <developer@example.com>
illes <developer@example.com>
Ilya <developer@example.com>
Ilya Georgievsky <developer@example.com>
Ionel Cristian Mărieș <developer@example.com>
Ionel Maries Cristian <developer@example.com>
Ionut Turturica <developer@example.com>
Iurii Kriachko <developer@example.com>
Ivan Metzlar <developer@example.com>
Ivan Virabyan <developer@example.com>
j0hnsmith <developer@example.com>
Jackie Leng <developer@example.com>
J Alan Brogan <developer@example.com>
Jameel Al-Aziz <developer@example.com>
James M. Allen <developer@example.com>
James Michael DuPont <developer@example.com>
James Pulec <developer@example.com>
James Remeika <developer@example.com>
Jamie Alessio <developer@example.com>
Jannis Leidel <developer@example.com>
Jared Biel <developer@example.com>
Jason Baker <developer@example.com>
Jason Baker <developer@example.com-domain>
Jason Veatch <developer@example.com>
Jasper Bryant-Greene <developer@example.com>
Javier Domingo Cansino <developer@example.com>
Javier Martin Montull <developer@example.com>
Jay Farrimond <developer@example.com>
Jay McGrath <developer@example.com>
jbiel <developer@example.com>
jbochi <developer@example.com>
Jed Smith <developer@example.com>
Jeff Balogh <developer@example.com>
Jeff Balogh <developer@example.com>
Jeff Terrace <developer@example.com>
Jeff Widman <developer@example.com>
Jelle Verstraaten <developer@example.com>
Jeremy Cline <developer@example.com>
Jeremy Zafran <developer@example.com>
jerry <developer@example.com>
Jerzy Kozera <developer@example.com>
Jerzy Kozera <developer@example.com>
jespern <developer@example.com>
Jesper Noehr <developer@example.com>
Jesse <developer@example.com>
jess <developer@example.com>
Jess Johnson <developer@example.com>
Jian Yu <developer@example.com>
JJ <developer@example.com>
João Ricardo <developer@example.com>
Jocelyn Delalande <developer@example.com>
JocelynDelalande <developer@example.com>
Joe Jevnik <developer@example.com>
Joe Sanford <developer@example.com>
Joe Sanford <developer@example.com>
Joey Wilhelm <developer@example.com>
John Anderson <developer@example.com>
John Arnold <developer@example.com>
John Barham <developer@example.com>
John Watson <developer@example.com>
John Watson <developer@example.com>
John Watson <developer@example.com>
John Whitlock <developer@example.com>
Jonas Haag <developer@example.com>
Jonas Obrist <developer@example.com>
Jonatan Heyman <developer@example.com>
Jonathan Jordan <developer@example.com>
Jonathan Sundqvist <developer@example.com>
jonathan vanasco <developer@example.com>
Jon Chen <developer@example.com>
Jon Dufresne <developer@example.com>
Josh <developer@example.com>
Josh Kupershmidt <developer@example.com>
Joshua "jag" Ginsberg <developer@example.com>
Josue Balandrano Coronel <developer@example.com>
Jozef <developer@example.com>
jpellerin <jpellerin@jpdesk.(none)>
jpellerin <none@none>
JP <developer@example.com>
JTill <developer@example.com>
Juan Gutierrez <developer@example.com>
Juan Ignacio Catalano <developer@example.com>
Juan Rossi <developer@example.com>
Juarez Bochi <developer@example.com>
Jude Nagurney <developer@example.com>
Julien Deniau <developer@example.com>
julienp <developer@example.com>
Julien Poissonnier <developer@example.com>
Jun Sakai <developer@example.com>
Justin Patrin <developer@example.com>
Justin Patrin <developer@example.com>
Kalle Bronsen <developer@example.com>
kamalgill <developer@example.com>
Kamil Breguła <developer@example.com>
Kanan Rahimov <developer@example.com>
Kareem Zidane <developer@example.com>
Keith Perkins <developer@example.com>
Ken Fromm <developer@example.com>
Ken Reese <developer@example.com>
keves <developer@example.com>
Kevin Gu <developer@example.com>
Kevin Harvey <developer@example.com>
Kevin McCarthy <developer@example.com>
Kevin Richardson <developer@example.com>
Kevin Richardson <developer@example.com>
Kevin Tran <developer@example.com>
Kieran Brownlees <developer@example.com>
Kirill Pavlov <developer@example.com>
Kirill Romanov <developer@example.com>
komu <developer@example.com>
Konstantinos Koukopoulos <developer@example.com>
Konstantin Podshumok <developer@example.com>
Kornelijus Survila <developer@example.com>
Kouhei Maeda <developer@example.com>
Kracekumar Ramaraju <developer@example.com>
Krzysztof Bujniewicz <developer@example.com>
kuno <developer@example.com>
Kxrr <developer@example.com>
Kyle Kelley <developer@example.com>
Laurent Peuch <developer@example.com>
lead2gold <developer@example.com>
Leo Dirac <developer@example.com>
Leo Singer <developer@example.com>
Lewis M. Kabui <developer@example.com>
llllllllll <developer@example.com>
Locker537 <developer@example.com>
Loic Bistuer <developer@example.com>
Loisaida Sam <developer@example.com>
lookfwd <developer@example.com>
Loren Abrams <developer@example.com>
Loren Abrams <developer@example.com>
Lucas Wiman <developer@example.com>
lucio <developer@example.com>
Luis Clara Gomez <developer@example.com>
Lukas Linhart <developer@example.com>
Łukasz Kożuchowski <developer@example.com>
Łukasz Langa <developer@example.com>
Łukasz Oleś <developer@example.com>
Luke Burden <developer@example.com>
Luke Hutscal <developer@example.com>
Luke Plant <developer@example.com>
Luke Pomfrey <developer@example.com>
Luke Zapart <developer@example.com>
mabouels <developer@example.com>
Maciej Obuchowski <developer@example.com>
Mads Jensen <developer@example.com>
Manuel Kaufmann <developer@example.com>
Manuel Vázquez Acosta <developer@example.com>
Marat Sharafutdinov <developer@example.com>
Marcelo Da Cruz Pinto <developer@example.com>
Marc Gibbons <developer@example.com>
Marc Hörsken <developer@example.com>
Marcin Kuźmiński <developer@example.com>
marcinkuzminski <developer@example.com>
Marcio Ribeiro <developer@example.com>
Marco Buttu <developer@example.com>
Marco Schweighauser <developer@example.com>
mariia-zelenova <developer@example.com>
Marin Atanasov Nikolov <developer@example.com>
Marius Gedminas <developer@example.com>
mark hellewell <developer@example.com>
Mark Lavin <developer@example.com>
Mark Lavin <developer@example.com>
Mark Parncutt <developer@example.com>
Mark Story <developer@example.com>
Mark Stover <developer@example.com>
Mark Thurman <developer@example.com>
Markus Kaiserswerth <developer@example.com>
Markus Ullmann <developer@example.com>
martialp <developer@example.com>
Martin Davidsson <developer@example.com>
Martin Galpin <developer@example.com>
Martin Melin <git@martinmelin.com>
Matt Davis <developer@example.com>
Matthew Duggan <developer@example.com>
Matthew J Morrison <developer@example.com>
Matthew Miller <developer@example.com>
Matthew Schinckel <developer@example.com>
mattlong <developer@example.com>
Matt Long <developer@example.com>
Matt Robenolt <developer@example.com>
Matt Robenolt <developer@example.com>
Matt Williamson <developer@example.com>
Matt Williamson <developer@example.com>
Matt Wise <developer@example.com>
Matt Woodyard <developer@example.com>
Mauro Rocco <developer@example.com>
Maxim Bodyansky <maxim@viking.(none)>
Maxime Beauchemin <developer@example.com>
Maxime Vdb <developer@example.com>
Mayflower <developer@example.com>
mbacho <developer@example.com>
mher <developer@example.com>
Mher Movsisyan <developer@example.com>
Michael Aquilina <developer@example.com>
Michael Duane Mooring <developer@example.com>
Michael Elsdoerfer developer@example.com <michael@puppetmaster.(none)>
Michael Elsdorfer <developer@example.com>
Michael Elsdörfer <developer@example.com>
Michael Fladischer <developer@example.com>
Michael Floering <developer@example.com>
Michael Howitz <developer@example.com>
michael <developer@example.com>
Michael <developer@example.com>
michael <michael@puppetmaster.(none)>
Michael Peake <developer@example.com>
Michael Permana <developer@example.com>
Michael Permana <developer@example.com>
Michael Robellard <developer@example.com>
Michael Robellard <developer@example.com>
Michal Kuffa <developer@example.com>
Miguel Hernandez Martos <developer@example.com>
Mike Attwood <developer@example.com>
Mike Chen <developer@example.com>
Mike Helmick <developer@example.com>
mikemccabe <developer@example.com>
Mikhail Gusarov <developer@example.com>
Mikhail Korobov <developer@example.com>
Mikołaj <developer@example.com>
Milen Pavlov <developer@example.com>
Misha Wolfson <developer@example.com>
Mitar <developer@example.com>
Mitar <developer@example.com>
Mitchel Humpherys <developer@example.com>
mklauber <developer@example.com>
mlissner <developer@example.com>
monkut <developer@example.com>
Morgan Doocy <developer@example.com>
Morris Tweed <developer@example.com>
Morton Fox <developer@example.com>
Môshe van der Sterre <developer@example.com>
Moussa Taifi <developer@example.com>
mozillazg <developer@example.com>
mpavlov <developer@example.com>
mperice <developer@example.com>
mrmmm <developer@example.com>
Muneyuki Noguchi <developer@example.com>
m-vdb <developer@example.com>
nadad <developer@example.com>
Nathaniel Varona <developer@example.com>
Nathan Van Gheem <developer@example.com>
Nat Williams <developer@example.com>
Neil Chintomby <developer@example.com>
Neil Chintomby <developer@example.com>
Nicholas Pilon <developer@example.com>
nicholsonjf <developer@example.com>
Nick Eaket <developer@example.com>
Nick Johnson <developer@example.com>
Nicolas Mota <developer@example.com>
nicolasunravel <developer@example.com>
Niklas Aldergren <developer@example.com>
Noah Kantrowitz <developer@example.com>
Noel Remy <developer@example.com>
NoKriK <developer@example.com>
Norman Richards <developer@example.com>
NotSqrt <developer@example.com>
nott <developer@example.com>
ocean1 <developer@example.com>
ocean1 <developer@example.com>
ocean1 <developer@example.com>
OddBloke <developer@example.com>
Oleg Anashkin <developer@example.com>
Olivier Aubert <developer@example.com>
Omar Khan <developer@example.com>
Omer Katz <developer@example.com>
Omer Korner <developer@example.com>
orarbel <developer@example.com>
orf <developer@example.com>
Ori Hoch <developer@example.com>
outself <developer@example.com>
Pablo Marti <developer@example.com>
pachewise <developer@example.com>
partizan <developer@example.com>
Pär Wieslander <developer@example.com>
Patrick Altman <developer@example.com>
Patrick Cloke <developer@example.com>
Patrick <developer@example.com>
Patrick Stegmann <developer@example.com>
Patrick Stegmann <developer@example.com>
Patrick Zhang <developer@example.com>
Paul English <developer@example.com>
Paul Jensen <developer@example.com>
Paul Kilgo <developer@example.com>
Paul McMillan <developer@example.com>
Paul McMillan <developer@example.com>
Paulo <developer@example.com>
Paul Pearce <developer@example.com>
Pavel Savchenko <developer@example.com>
Pavlo Kapyshin <developer@example.com>
pegler <developer@example.com>
Pepijn de Vos <developer@example.com>
Peter Bittner <developer@example.com>
Peter Brook <developer@example.com>
Philip Garnero <developer@example.com>
Pierre Fersing <developer@example.com>
Piotr Maślanka <developer@example.com>
Piotr Sikora <developer@example.com>
PMickael <developer@example.com>
PMickael <developer@example.com>
Polina Giralt <developer@example.com>
precious <developer@example.com>
Preston Moore <developer@example.com>
Primož Kerin <developer@example.com>
Pysaoke <developer@example.com>
Rachel Johnson <developer@example.com>
Rachel Willmer <developer@example.com>
raducc <developer@example.com>
Raf Geens <developer@example.com>
Raghuram Srinivasan <developer@example.com>
Raphaël Riel <developer@example.com>
Raphaël Slinckx <developer@example.com>
Régis B <developer@example.com>
Remigiusz Modrzejewski <developer@example.com>
Rémi Marenco <developer@example.com>
rfkrocktk <developer@example.com>
Rick van Hattem <developer@example.com>
Rick Wargo <developer@example.com>
Rico Moorman <developer@example.com>
Rik <developer@example.com>
Rinat Shigapov <developer@example.com>
Riyad Parvez <developer@example.com>
rlotun <developer@example.com>
rnoel <developer@example.com>
Robert Knight <developer@example.com>
Roberto Gaiser <developer@example.com>
roderick <developer@example.com>
Rodolphe Quiedeville <developer@example.com>
Roger Hu <developer@example.com>
Roger Hu <developer@example.com>
Roman Imankulov <developer@example.com>
Roman Sichny <developer@example.com>
Romuald Brunet <developer@example.com>
Ronan Amicel <developer@example.com>
Ross Deane <developer@example.com>
Ross Lawley <developer@example.com>
Ross Patterson <developer@example.com>
Ross <developer@example.com>
Rudy Attias <developer@example.com>
rumyana neykova <developer@example.com>
Rumyana Neykova <developer@example.com>
Rune Halvorsen <developer@example.com>
Rune Halvorsen <runeh@vorkosigan.(none)>
runeh <runeh@vorkosigan.(none)>
Russell Keith-Magee <developer@example.com>
Ryan Guest <developer@example.com>
Ryan Hiebert <developer@example.com>
Ryan Kelly <developer@example.com>
Ryan Luckie <developer@example.com>
Ryan Petrello <developer@example.com>
Ryan P. Kelly <developer@example.com>
Ryan P Kilby <developer@example.com>
Salvatore Rinchiera <developer@example.com>
Sam Cooke <developer@example.com>
samjy <developer@example.com>
Sammie S. Taunton <developer@example.com>
Samuel Dion-Girardeau <developer@example.com>
Samuel Dion-Girardeau <developer@example.com>
Samuel GIFFARD <developer@example.com>
Scott Cooper <developer@example.com>
screeley <screeley@screeley-laptop.(none)>
sdcooke <developer@example.com>
Sean O'Connor <developer@example.com>
Sean Wang <developer@example.com>
Sebastian Kalinowski <developer@example.com>
Sébastien Fievet <developer@example.com>
Seong Won Mun <developer@example.com>
Sergey Fursov <developer@example.com>
Sergey Tikhonov <developer@example.com>
Sergi Almacellas Abellana <developer@example.com>
Sergio Fernandez <developer@example.com>
Seungha Kim <developer@example.com>
shalev67 <developer@example.com>
Shitikanth <developer@example.com>
Silas Sewell <developer@example.com>
Simon Charette <developer@example.com>
Simon Engledew <developer@example.com>
Simon Josi <developer@example.com>
Simon Legner <developer@example.com>
Simon Peeters <developer@example.com>
Simon Schmidt <developer@example.com>
skovorodkin <developer@example.com>
Slam <developer@example.com>
Smirl <developer@example.com>
squfrans <developer@example.com>
Srinivas Garlapati <developer@example.com>
Stas Rudakou <developer@example.com>
Static <developer@example.com>
Steeve Morin <developer@example.com>
Stefan hr Berder <developer@example.com>
Stefan Kjartansson <developer@example.com>
Steffen Allner <developer@example.com>
Stephen Weber <developer@example.com>
Steven Johns <developer@example.com>
Steven Parker <developer@example.com>
Steven <developer@example.com>
Steven Sklar <developer@example.com>
Steven Skoczen <developer@example.com>
Steven Skoczen <developer@example.com>
Steve Peak <developer@example.com>
stipa <developer@example.com>
sukrit007 <developer@example.com>
Sukrit Khera <developer@example.com>
Sundar Raman <developer@example.com>
sunfinite <developer@example.com>
sww <developer@example.com>
Tadej Janež <developer@example.com>
Taha Jahangir <developer@example.com>
Takeshi Kanemoto <developer@example.com>
TakesxiSximada <developer@example.com>
Tamer Sherif <developer@example.com>
Tao Qingyun <developer@example.com>
Tarun Bhardwaj <developer@example.com>
Tayfun Sen <developer@example.com>
Tayfun Sen <developer@example.com>
Tayfun Sen <developer@example.com>
tayfun <developer@example.com>
Taylor C. Richberger <developer@example.com>
taylornelson <developer@example.com>
Theodore Dubois <developer@example.com>
Theo Spears <developer@example.com>
Thierry RAMORASOAVINA <developer@example.com>
Thijs Triemstra <developer@example.com>
Thomas French <developer@example.com>
Thomas Grainger <developer@example.com>
Thomas Johansson <developer@example.com>
Thomas Meson <developer@example.com>
Thomas Minor <developer@example.com>
Thomas Wright <developer@example.com>
Timo Sugliani <developer@example.com>
Timo Sugliani <tsugliani@tsugliani-desktop.(none)>
Titusz <developer@example.com>
tnir <developer@example.com>
Tobias Kunze <developer@example.com>
Tocho Tochev <developer@example.com>
Tomas Machalek <developer@example.com>
Tomasz Święcicki <developer@example.com>
Tom 'Biwaa' Riat <developer@example.com>
Tomek Święcicki <developer@example.com>
Tom S <developer@example.com>
tothegump <developer@example.com>
Travis Swicegood <developer@example.com>
Travis Swicegood <developer@example.com>
Travis <developer@example.com>
Trevor Skaggs <developer@example.com>
Ujjwal Ojha <developer@example.com>
unknown <Jonatan@.(none)>
Valentyn Klindukh <developer@example.com>
Viktor Holmqvist <developer@example.com>
Vincent Barbaresi <developer@example.com>
Vincent Driessen <developer@example.com>
Vinod Chandru <developer@example.com>
Viraj <developer@example.com>
Vitaly Babiy <developer@example.com>
Vitaly <developer@example.com>
Vivek Anand <developer@example.com>
Vlad <developer@example.com>
Vladimir Gorbunov <developer@example.com>
Vladimir Kryachko <developer@example.com>
Vladimir Rutsky <developer@example.com>
Vladislav Stepanov <developer@example.com>
Vsevolod <developer@example.com>
Wes Turner <developer@example.com>
wes <developer@example.com>
Wes Winham <developer@example.com>
w- <developer@example.com>
whendrik <developer@example.com>
Wido den Hollander <developer@example.com>
Wieland Hoffmann <developer@example.com>
Wiliam Souza <developer@example.com>
Wil Langford <developer@example.com>
William King <developer@example.com>
Will <developer@example.com>
Will Thompson <developer@example.com>
winhamwr <developer@example.com>
Wojciech Żywno <developer@example.com>
W. Trevor King <developer@example.com>
wyc <developer@example.com>
wyc <developer@example.com>
xando <developer@example.com>
Xavier Damman <developer@example.com>
Xavier Hardy <developer@example.com>
Xavier Ordoquy <developer@example.com>
xin li <developer@example.com>
xray7224 <developer@example.com>
y0ngdi <developer@example.com>
Yan Kalchevskiy <developer@example.com>
Yohann Rebattu <developer@example.com>
Yoichi NAKAYAMA <developer@example.com>
Yuhannaa <developer@example.com>
YuLun Shih <developer@example.com>
Yury V. Zaytsev <developer@example.com>
Yuval Greenfield <developer@example.com>
Zach Smith <developer@example.com>
Zhang Chi <developer@example.com>
Zhaorong Ma <developer@example.com>
Zoran Pavlovic <developer@example.com>
ztlpn <developer@example.com>
何翔宇(Sean Ho) <developer@example.com>
許邱翔 <developer@example.com>

.. note::

    This wall was automatically generated from git history,
    so sadly it doesn't not include the people who help with more important
    things like answering mailing-list questions.


.. _v420-important:

Important Notes
===============

Supported Python Versions
-------------------------

The supported Python Versions are:

- CPython 2.7
- CPython 3.4
- CPython 3.5
- CPython 3.6
- PyPy 5.8 (``pypy2``)

.. _v420-news:

News
====

Result Backends
---------------

New Redis Sentinel Results Backend
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Redis Sentinel provides high availability for Redis.
A new result backend supporting it was added.

Cassandra Results Backend
~~~~~~~~~~~~~~~~~~~~~~~~~

A new `cassandra_options` configuration option was introduced in order to configure
the cassandra client.

See :ref:`conf-cassandra-result-backend` for more information.

DynamoDB Results Backend
~~~~~~~~~~~~~~~~~~~~~~~~

A new `dynamodb_endpoint_url` configuration option was introduced in order
to point the result backend to a local endpoint during development or testing.

See :ref:`conf-dynamodb-result-backend` for more information.

Python 2/3 Compatibility Fixes
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Both the CouchDB and the Consul result backends accepted byte strings without decoding them to Unicode first.
This is now no longer the case.

Canvas
------

Multiple bugs were resolved resulting in a much smoother experience when using Canvas.

Tasks
-----

Bound Tasks as Error Callbacks
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

We fixed a regression that occurred when bound tasks are used as error callbacks.
This used to work in Celery 3.x but raised an exception in 4.x until this release.

In both 4.0 and 4.1 the following code wouldn't work:

.. code-block:: python

  @app.task(name="raise_exception", bind=True)
  def raise_exception(self):
      raise Exception("Bad things happened")


  @app.task(name="handle_task_exception", bind=True)
  def handle_task_exception(self):
      print("Exception detected")

  subtask = raise_exception.subtask()

  subtask.apply_async(link_error=handle_task_exception.s())

Task Representation
~~~~~~~~~~~~~~~~~~~

- Shadowing task names now works as expected.
  The shadowed name is properly presented in flower, the logs and the traces.
- `argsrepr` and `kwargsrepr` were previously not used even if specified.
  They now work as expected. See :ref:`task-hiding-sensitive-information` for more information.

Custom Requests
~~~~~~~~~~~~~~~

We now allow tasks to use custom `request <celery.worker.request.Request>`:class: classes
for custom task classes.

See :ref:`task-requests-and-custom-requests` for more information.

Retries with Exponential Backoff
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Retries can now be performed with exponential backoffs to avoid overwhelming
external services with requests.

See :ref:`task-autoretry` for more information.

Sphinx Extension
----------------

Tasks were supposed to be automatically documented when using Sphinx's Autodoc was used.
The code that would have allowed automatic documentation had a few bugs which are now fixed.

Also, The extension is now documented properly. See :ref:`sphinx` for more information.
