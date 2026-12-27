/** The back room: the painting that they throw darts at, and the table where nobody is allowed to laugh. */
import { isHere } from '../../../../systems/House.js';

const PLAY = { text: 'Play darts', go: 'DartsWho' };

export const IN_THE_BACK_ROOM = [
    {
        id: 'darts', who: ['Garrick'], more: ['Maud', 'Corbet'], least: 1, most: 3, room: 'back', spot: 'painting', parts: ['supper', 'late'], weight: 2.2,
        doing: 'Throwing darts', cast: ['garrick-dart'],
        near: { Garrick: { text: '(Pull his dart out for him)', tell: [`It has gone in all the way up to the feathers. You need one foot against the wall.`, `You have learned how to do it. You turn it first.`] }, Maud: { text: "(Hold Maud's coins for her)", tell: [`There are a great many of them, and they are all wet.`, `She pours them into your hands without looking. She has been winning for some time.`] } },
        nights: [
            {
                look: `The back room is long and low, and it smells of chalk. At the far end there is a painting of a man in a crown. He has had a hard life. There are three darts in his nose.\n\n"Nobody AIMS for the nose," says Garrick. "It is only where they like to go."`,
                choices: [
                    { text: 'Who is he?', free: true, tell: { note: 'duke', content: `"THAT," says Garrick, "is the true king of [[Orlenmark]]." The whole room laughs. A man who can't possibly have heard it laughs, too.` } },
                    { text: 'So he was the king?', after: 0, free: true, tell: (g) => (isHere(g, 'Maud') ? { cast: ['maud-dart'], content: `"He SAID so," says Maud. She throws. It goes in next to the ear. "My uncle said that he was a fish."` } : `"He SAID so," says Garrick. "My uncle said that he could fly. We only let him try it once."`) },
                    PLAY
                ],
                again: `Another one goes into the nose. Nobody even looks around.`
            },
            {
                look: `Somebody has given the king a mustache, in chalk. It suits him. There is a dart in the middle of it, and nobody will say whose it is.`,
                choices: [
                    { text: '(Put the painting straight)', cheer: 4, tell: `You push the frame up on the left side, and the whole room groans. "It has taken us YEARS to learn him like that," says Garrick. He pushes it down again.` },
                    { text: 'Did you ever see him?', tell: `"From behind," says Garrick. "It was a parade. I was six. He had a very good hat." He throws. It goes into the hat.` },
                    PLAY
                ],
                again: `The mustache has got longer. It goes around the frame now.`
            },
            {
                look: `There is chalk all over the floor. They are standing around a score that nobody can read any more, and each of them is quite sure that he was in front.`,
                choices: [
                    { text: 'Garrick won', cheer: 4, tell: `"HA!" says Garrick. He picks you up. "I don't know who this is," he says to the others, "but he can STAY."` },
                    { text: 'The king won', cheer: 5, tell: `There is a silence, while they look at it from that side. "He's had practice," somebody says.` },
                    PLAY
                ],
                again: `They have wiped it out, and they have started to argue about the new one before anybody has thrown.`
            }
        ]
    },
    {
        id: 'longface', who: ['Corbet'], more: ['Dunstan', 'Garrick', 'Pell', 'Tam', 'Emmerich', 'Maud', 'Wren'], least: 4, most: 6, room: 'back', spot: 'round', parts: ['supper', 'late'], weight: 2,
        name: 'The round table', doing: 'Nobody is laughing', art: 'long-face-table', seen: ['crowd-table'], leave: 'Get up quietly',
        nights: [
            {
                look: (g) => [
                    `There are people all the way around the table, shoulder to shoulder, and none of them are smiling. It looks like a funeral. "You look at me, and I say something," says Corbet. "If your face moves, you buy."`,
                    ...(isHere(g, 'Dunstan') ? [`He looks around. "Dunstan is out," says Corbet.\n\n<<"You haven't started yet.">>\n\n"I never need to," says Corbet. Dunstan has got his forehead on the table, and his shoulders are shaking.`] : [])
                ],
                choices: [
                    { text: 'Sit down. No smiling', go: 'LongFaceRules' },
                    { text: '(Only watch)', cheer: 4, tell: `Corbet looks at the man across from him. He looks at him for a very long time. "Turnip," says Corbet. The man leaves the room. You can hear him in the yard.` }
                ],
                again: `Somebody has coughed. They are all looking at him.`
            },
            {
                look: `It is so quiet in the back room that you come in on your toes. Then you see why. They have been at it for an hour, and nobody has lost yet, and one of them has started to cry.`,
                choices: [
                    { text: 'Sit down. No smiling', go: 'LongFaceRules' },
                    { text: '(Make a face behind Corbet)', cheer: 6, tell: `Three of them go at the same moment. Corbet turns around. You are looking at the ceiling. "Somebody," says Corbet, "is a professional."` }
                ],
                again: `"Again," says Corbet, in a voice like a gravedigger.`
            }
        ]
    },
    {
        id: 'watch', who: ['Emmerich'], room: 'back', spot: 'bench', parts: ['supper', 'late'], weight: 1.4,
        doing: 'Watching the darts', cast: ['emmerich-straight'], seen: ['emmerich-rain'],
        near: { Emmerich: { text: '(Stand next to him)', tell: [`You stand next to him, and you both watch. After a while you notice that you are standing up straighter. So has he.`, `He moves his glass, so that there is room for yours.`] } },
        nights: [
            {
                look: `Sir Emmerich is standing by the wall of the back room, very straight, with his glass in his hand. He is watching the darts go in. His face does not move, but now and then one of his fingers does.`,
                choices: [
                    { text: "Don't you play?", tell: `"I would feel that I was turning my back on somebody," says Sir Emmerich.` },
                    { text: 'Does it look like him?', tell: `He looks at the painting for a long time. "The hands are right," says Sir Emmerich.` }
                ],
                again: `A dart goes in. One of Sir Emmerich's fingers moves.`
            },
            {
                cast: ['emmerich-dart'],
                look: `Somebody's dart has fallen down next to Sir Emmerich's foot. He has picked it up, and he is holding it on his open hand until somebody comes to get it. Nobody has come. He does not seem to mind.`,
                choices: [
                    { text: '(Take it)', tell: `"Handle first," says Sir Emmerich, and he turns it around for you.` },
                    { text: 'Throw it yourself', cheer: 5, tell: `He looks at the painting, and he looks at the dart. Then he throws it, without any trouble at all, into the frame, as far away from the face as it can go. "There," says Sir Emmerich. He is breathing quite fast.` }
                ],
                again: `The hand is empty again. He is still holding it out.`
            }
        ]
    }
];
