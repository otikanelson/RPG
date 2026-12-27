/** Two people talking to each other, the other half: everybody who talks with Osk, Maud, Wren or Isolde. How it works: talks.js */
export const MORE_TALKS = [
    {
        id: 'PellIsolde', who: ['Pell', 'Isolde'], about: 'who is louder',
        lines: [
            ['Pell', `"A candle can't walk," says Pell. "That is all that I am saying. It stands in one place, and it tells ONE person what time it is."`],
            ['Isolde', `"It tells him quietly," says Isolde.`],
            ['Pell', `"I have worn out four pairs of shoes, and I have had a cabbage thrown at me, so that people should know when it is ten."\n\n"Yes," says Isolde. "I heard you. I was asleep."`],
            ['Pell', `Pell opens his mouth, and he shuts it again. He looks at the thin red lines on the candle in her hand. "May I?" he says. She lets him hold it. He counts them, and his lips move.`],
            ['Isolde', `"It is never late," says Isolde. "And it does not need to be thanked."\n\n"I don't need to be THANKED," says Pell. He goes a bit pink.`]
        ],
        sides: [
            { text: 'I like to hear somebody walk past', likes: 'Pell', hurts: null, lines: [['Pell', `"There," says Pell. "THERE."`], ['Isolde', `Isolde thinks about it for longer than you had expected. "Yes," she says. "It is a different thing. There is that." She buys him a mug of milk, and he does not know where to look.`]] },
            { text: 'I would buy the candle', likes: 'Isolde', hurts: 'Pell', lines: [['Isolde', `"Three for a penny," says Isolde. "They don't sing."`], ['Pell', `"I don't sing EITHER," says Pell. "That is Dunstan." He gives her the candle back, very carefully, with the lines to the front.`]] }
        ],
        out: [['Pell', `"Is that one right?" Pell asks her in the end, very quietly, behind his hand. He means the candle.\n\n"It is a candle," says Isolde. "It doesn't know how to be wrong."`]],
        again: `Pell has bought one of Isolde's candles. He is walking up and down with it.`
    },
    {
        id: 'PellWren', who: ['Pell', 'Wren'], about: 'a boy with a broom',
        lines: [
            ['Pell', `"There was a boy," says Pell. "He used to sweep my step, on Sweeping Day, for a penny. He did the corners. I would like to know what became of him. One worries."`],
            ['Wren', `"What did he look like?" says Wren. She has stopped sweeping.`],
            ['Pell', `"Small. Very sharp eyes. Hair like a hedge. He had a big cap on, and he never took it off. I said to him, you ought to have your hair cut."`],
            ['Wren', `"And what did he say?"\n\n"He said that he would think about it," says Pell.`],
            ['Pell', `Wren puts her broom under her arm, and she scrapes her hair back with both hands, and she looks at him. Pell looks at her. It takes a very long time, and it is wonderful to watch.`]
        ],
        sides: [
            { text: "She's still doing the corners, Pell", likes: ['Pell', 'Wren'], hurts: null, lines: [['Pell', `"Oh," says Pell. "But you had a CAP on." He gets out his purse. He looks for something in it for a while. "I never gave you anything for the year with the snow," he says.`], ['Wren', `Wren looks at the penny in her hand. "I did it twice, that year," she says. "It kept coming back."`]] },
            { text: '(Say nothing, and enjoy it)', likes: 'Wren', hurts: null, lines: [['Pell', `"You have got something of him," says Pell at last. "Around the eyes. Would you be a relation?"`], ['Wren', `"Yes," says Wren. "Quite a close one."`]] }
        ],
        out: [['Wren', `"I'll look out for him," says Wren.\n\n"Thank you," says Pell. "Tell him that he did very good corners."`]],
        again: `Wren is wearing a big cap tonight. Pell keeps looking at her as if there were a word on the tip of his tongue.`
    },
    {
        id: 'PellMaud', who: ['Pell', 'Maud'], about: 'low water',
        lines: [
            ['Maud', `"Low water at six, he says. He calls it down the lane. So I go down there at six," says Maud, "and I put my foot out, and there is no low water. There is only water."`],
            ['Pell', `"It was six," says Pell.`],
            ['Maud', `"It was up to HERE." She shows you. "It had my net, and it had my good lantern. I had to swim for it. And I can't swim."`],
            ['Pell', `"Then how are you here?" says Pell.\n\nMaud thinks about it. "I was angry," she says.`],
            ['Pell', `Pell has gone very quiet. He takes out his small book, and he turns back a good many pages. "It may have been five," he says. "I had a cold." He looks as if he would like to be arrested.`]
        ],
        sides: [
            { text: 'You should buy her a new net', likes: 'Maud', hurts: null, lines: [['Pell', `"I have got four gold," says Pell. He puts it on the table, coin by coin, and each of them is polished.`], ['Maud', `Maud looks at the coins. She pushes three of them back. "It had a hole in it," she says. "Don't tell him that," she says to you, right in front of him.`]] },
            { text: 'She could have looked at the river', likes: 'Pell', hurts: 'Maud', lines: [['Maud', `"I was looking at my FEET," says Maud. "It's STEEP." She picks up her basket, and she goes to stand with somebody who has got more sense.`], ['Pell', `"She is quite right, though," says Pell miserably.`]] }
        ],
        out: [['Maud', `"Next time," says Maud, "you come with me. And you can call it from in there."`], ['Pell', `"At what time?" says Pell.\n\n"You tell ME," says Maud.`]],
        again: `Pell has been down to the river, to look at it. He has written down where it was.`
    },
    {
        id: 'DunstanOsk', who: ['Dunstan', 'Osk'], about: 'half of the slate',
        lines: [
            ['Osk', `"That is you," says Osk. He points at the big bell on the slate. Then he points along the marks behind it, and he walks a few steps, and he goes on pointing. "And that is still you."`],
            ['Dunstan', `"It is a good LIKENESS," says Dunstan.`],
            ['Osk', `"Thirty-one," says Osk. "That is in gold."`],
            ['Dunstan', `"I will pay you on FRIDAY," says Dunstan.\n\n"You said that," says Osk. He moves a bottle. There is a small drawing behind it, of a man with his mouth open, and next to him somebody has drawn a great many Fridays.`],
            ['Dunstan', `Dunstan looks at it for a while. The smile gets smaller. "I only ever had TWO of them myself," he says. "The rest were for people."`],
            ['Osk', `"I know who they were for," says Osk. "I poured them."`]
        ],
        sides: [
            { text: 'Then half of the house owes you, Osk', likes: ['Dunstan', 'Osk'], hurts: null, lines: [['Osk', `Osk looks at the room. He looks at one after another, and you can see him adding. "Hm," says Osk. He wipes one third of the bell away with his sleeve. He has never been seen to do it before.`], ['Dunstan', `"DRINKS!" shouts Dunstan. "For EVERYBODY!"\n\nOsk picks up the chalk again.`]] },
            { text: 'You should pay him, Dunstan', likes: 'Osk', hurts: 'Dunstan', lines: [['Dunstan', `"Yes," says Dunstan. He turns out his pockets. There are two coins, and a ribbon, and a bird's egg. He puts all of it on the bar, in a row.`], ['Osk', `Osk takes the two coins. He looks at the egg for a while, and he gives it back.`]] }
        ],
        out: [['Osk', `Osk draws one more mark. "What was that for?" says Dunstan.\n\n"Talking," says Osk.`]],
        again: `Osk has started a second slate, for Dunstan alone. Dunstan is showing it to people.`
    },
    {
        id: 'NanOsk', who: ['Nan', 'Osk'], about: 'who runs the place',
        lines: [
            ['Nan', `"I have moved the barrels," says Nan. "And I have let the back room to two families. And we are having beans on Thursday."`],
            ['Osk', `"Hm," says Osk.`],
            ['Nan', `"And that table has to go. It wobbles. And I have told the man with the goat that he can stay."`],
            ['Osk', `Osk puts down his mug. "Whose tavern is it?" he says. He is not angry. He seems to want to know.`],
            ['Nan', `Nan looks at him with real surprise. "It's yours," she says. "Your father left it to you. I was standing next to the bed."`],
            ['Osk', `"I thought so," says Osk. He picks up the mug again. Neither of them moves for a moment. "What sort of beans?" says Osk.`]
        ],
        sides: [
            { text: 'She ought to ask you first, Osk', likes: null, hurts: 'Nan', lines: [['Nan', `"ASK him?" says Nan. "I asked him something in the spring. I am still waiting."`], ['Osk', `"The answer is yes," says Osk. He has clearly been thinking about it.`]] },
            { text: 'It seems to be working', likes: ['Nan', 'Osk'], hurts: null, lines: [['Osk', `Osk nods. "I count it," he says. "She does it."`], ['Nan', `"That's the first time that anybody has explained it to me," says Nan. She wipes the bar for him, the whole length of it, and he lets her. You have the feeling that you are looking at something very private.`]] }
        ],
        out: [['Osk', `"The table can stay," says Osk after a while.\n\n"It WOBBLES," says Nan.\n\n"So do I," says Osk.`]],
        again: `Nan is telling Osk what he has decided.`
    },
    {
        id: 'NanMaud', who: ['Nan', 'Maud'], about: 'the price of eels',
        lines: [
            ['Nan', `"My mother paid your mother tuppence for an eel," says Nan.`],
            ['Maud', `"And your mother gave my mother soup, every time, and she said that it was left over," says Maud. "It was never left over. It was hot."`],
            ['Nan', `"She was a very thin woman," says Nan.\n\n"She was NOT," says Maud. "She held her breath. She used to do it all the way up the lane. For the soup."`],
            ['Nan', `Nan has got her hand over her mouth. "Mine used to look out for her," she says. "She would say, quick, here comes that poor woman, put the good bread away and get out the BEST bread."`],
            ['Maud', `Neither of them has got an eel in her hand any more. It is on the table between them. It is listening.`]
        ],
        sides: [
            { text: 'So who won?', likes: ['Nan', 'Maud'], hurts: null, lines: [['Maud', `They look at each other. "Mine did," they both say.`], ['Nan', `"Four," says Nan.\n\n"Go on, then," says Maud. "But I want soup."`]] },
            { text: 'Then it should still be tuppence', likes: 'Nan', hurts: null, lines: [['Maud', `"Everything's gone up since then," says Maud. "Even the river."`], ['Nan', `"I will give you tuppence, and I will give you a pie," says Nan. Maud takes a deep breath, and she holds it, and she looks as thin as she can.`]] }
        ],
        out: [['Nan', `"Take the eel, and go," says Nan. "I can't argue with you now. You have spoiled it."`], ['Maud', `Maud leaves the eel where it is. "Same time tomorrow," she says.`]],
        again: `Maud is holding her breath in the kitchen door. Nan is getting out the best bread.`
    },
    {
        id: 'CorbetMaud', who: ['Corbet', 'Maud'], about: 'a very tall hat',
        lines: [
            ['Corbet', `"Eels," says Corbet, "are a penny for ten. Everybody knows that. And in twenty-two years this woman never once had an eel with her."`],
            ['Maud', `"I like a walk," says Maud.`],
            ['Corbet', `"She would come over in the evening, with nothing in her hands, and she had a hat on. It was a tall one. It got taller every week."`],
            ['Maud', `"I've got a long head," says Maud.`],
            ['Corbet', `"I said to her once, Maud, your hat is wet. And she said, it's been raining. And I said, it's only raining on your HAT." Corbet has to hold on to something. "And the hat MOVED."`],
            ['Maud', `"Forty," says Maud. She does not smile, but one side of her face knows about it. "In one go. I had a stiff neck till Easter."`]
        ],
        sides: [
            { text: 'You owe him fourpence, then', likes: 'Corbet', hurts: null, lines: [['Maud', `"Do I?" says Maud. She takes off the hat that she is wearing, and she turns it over. Four wet pennies fall out of it, and something small that runs away.`], ['Corbet', `Corbet looks at the pennies as if they were his children. "I will never spend them," he says.`]] },
            { text: 'Why did you let her through?', likes: 'Maud', hurts: null, lines: [['Corbet', `"She had gone to the TROUBLE," says Corbet.`], ['Maud', `Maud hits him on the arm, and he falls off the bench. They have obviously been very close for a long time.`]] }
        ],
        out: [['Maud', `"What was it that you used to say?" says Maud.`], ['Corbet', `"Mind your head," says Corbet.`]],
        again: `Maud has come in wearing a very tall hat. Corbet takes off his hood to it.`
    },
    {
        id: 'CorbetOsk', who: ['Corbet', 'Osk'], about: 'the top row',
        lines: [
            ['Corbet', `"That one is Hobb," says Corbet. He is pointing at the row of drawings along the top of the slate. "He had just had a new hat. And that's the one with the ladder. And that's his brother, who didn't speak to him."`],
            ['Osk', `"They are standing next to each other," says Osk. "In there. I went and looked."`],
            ['Corbet', `"Are they?" says Corbet. "Well. That will be awkward for them, when it starts again."`],
            ['Osk', `Osk takes the chalk. The lines of the ladder have got a bit thin, and he goes over them. "You did that yesterday," says Corbet.\n\n"It fades," says Osk.`],
            ['Corbet', `They both look at the row for a while. "What do they owe, all of them together?" says Corbet.\n\n"Nothing much," says Osk. "It is only so that they have to come back."`]
        ],
        sides: [
            { text: 'Tell me about the others', likes: ['Corbet', 'Osk'], hurts: null, lines: [['Corbet', `They tell you. It takes the rest of the evening. There is one who whistles, and one who can't stop buying hens, and one who always leaves without saying good night. "I said to him that day, you could say good night," says Corbet. "And he said, it's the middle of the morning."`], ['Osk', `"Two for Hobb," says Osk at the end. He pours them, and he puts them on the shelf, to wait.`]] },
            { text: 'What if they never come back?', likes: null, hurts: 'Osk', lines: [['Osk', `Osk puts the chalk down. He goes to the other end of the bar, and he begins to wipe something that is clean.`], ['Corbet', `"We don't say that one," says Corbet to you. He is quite kind about it.`]] }
        ],
        outText: 'Drink to the top row',
        out: [['Corbet', `You lift your mug to the slate. Corbet does it, too. Osk does not drink, but he straightens the bottles underneath, so that it all looks nice.`]],
        again: `Corbet is reading out the top row of the slate, in case somebody has walked in.`
    },
    {
        id: 'CorbetWren', who: ['Corbet', 'Wren'], about: 'a clean floor',
        lines: [
            ['Wren', `"Halt," says Wren. She is holding her broom sideways, across the middle of the room. The floor behind it is wet, and it shines. "One penny."`],
            ['Corbet', `Corbet stops with one foot in the air. "That's MY line," he says.`],
            ['Wren', `"It's my floor."\n\n"I am an officer of the bridge," says Corbet.\n\n"A halfpenny, then," says Wren, "if you're a pig."`],
            ['Corbet', `Corbet looks at the broom. He looks at the way that she is standing: with her weight on both feet, and her chin up, and her eyes on his boots and not on his face. Something goes across him like weather.`],
            ['Corbet', `"Who taught you that?" he says. "With the feet?"\n\n"You did," says Wren. "I watched you for a whole summer. I was under the bridge. It was cool there."`]
        ],
        sides: [
            { text: 'Pay the lady, Corbet', likes: ['Wren', 'Corbet'], hurts: null, lines: [['Corbet', `Corbet goes through all of his pockets. He finds a penny, and he puts it in her hand, and he closes her fingers around it. "First one that I have ever paid," he says. "You will want to give me a receipt."`], ['Wren', `Wren bites the penny, to see if it is real. Then she lifts the broom, as high as she can. "Mind the wet, sir," she says.`]] },
            { text: 'Oink', likes: 'Corbet', hurts: null, lines: [['Wren', `"HAT," says Wren and Corbet, both at the same time.`], ['Corbet', `They look at each other. Corbet has got tears in his eyes, and he is grinning like a gate. "Twenty-two years," he says. "I thought that it would die with me."`]] }
        ],
        out: [['Wren', `"You can go around," says Wren.`], ['Corbet', `Corbet goes around. It takes him quite some time, along the wall, past everybody's knees. He has never been so proud.`]],
        again: `There are two brooms across the kitchen door. Nobody can get in at all.`
    },
    {
        id: 'EmmerichWren', who: ['Emmerich', 'Wren'], about: 'how to bow',
        lines: [
            ['Emmerich', `"From the waist," says Sir Emmerich. "Not from the neck. The neck is for chickens."`],
            ['Wren', `Wren bows. Something falls out of her sleeve. It is a fork.`],
            ['Emmerich', `Sir Emmerich looks at the fork, and he decides not to have seen it. "Better," he says. "Now, one is not looking at the floor. One is ALLOWING oneself not to look at the other person."`],
            ['Wren', `"But there's a button down there," says Wren.\n\n"There is always a button," says Sir Emmerich. "That is the hard part. For nineteen years there was a pearl under the king's table, right in front of my foot."`],
            ['Wren', `Wren stands up straight, all at once. "Is it still THERE?" she says.`]
        ],
        sides: [
            { text: 'Bow to me. I will tell you', likes: 'Wren', hurts: null, lines: [['Wren', `She does it so well that a man at the next table gets up and gives her his seat. She comes up again with a very straight face, and with the button.`], ['Emmerich', `"I did not see that," says Sir Emmerich. "It was perfect."`]] },
            { text: 'What does she need it for?', likes: 'Emmerich', hurts: null, lines: [['Emmerich', `"One day somebody will come in at that door who deserves it," says Sir Emmerich, "and nobody will know how."`], ['Wren', `"Hesta comes in," says Wren. They both think about it. The next time that the door opens and it is Hesta, the two of them go down together, from the waist. "What have you BROKEN?" says Hesta.`]] }
        ],
        out: [['Emmerich', `"Once more," says Sir Emmerich, "and this time without the cutlery."`]],
        again: `Wren has just bowed to the cat. The cat took it as if it had been owed.`
    },
    {
        id: 'EmmerichIsolde', who: ['Emmerich', 'Isolde'], about: 'a candle every night',
        lines: [
            ['Emmerich', `"One, if you please," says Sir Emmerich. He holds out a coin, and Isolde gives him a candle. He looks at it, and he thanks her, and he puts it inside his coat.`],
            ['Isolde', `"That makes two hundred and nine," says Isolde.\n\n"I believe that you are right," says Sir Emmerich.`],
            ['Isolde', `"Your window is dark, Sir Emmerich. I walk past it. It is dark every night." She does not let go of the coin. "What do you DO with them?"`],
            ['Emmerich', `Sir Emmerich looks at a place a little above her head. "I have them in a drawer," he says. "They are very well made. It seemed a pity."`],
            ['Isolde', `"They are made to be burned."\n\n"So I understand," says Sir Emmerich. "And then one would have had them." He smooths the front of his coat, where the candle is.`]
        ],
        sides: [
            { text: 'Light one tonight', likes: 'Isolde', hurts: null, lines: [['Emmerich', `He takes it out again. He holds it for a long time. Then he puts it down on the table, and he looks at Isolde, and she lights it for him. "Oh," says Sir Emmerich. "It is rather a good one, isn't it?"`], ['Isolde', `She stays until it is a third shorter. She has never been this late. Neither of them says a word, and you have the feeling that it is going very well.`]] },
            { text: 'Then why do you buy them?', likes: 'Emmerich', hurts: null, lines: [['Emmerich', `"One can hardly come up to a lady every evening," says Sir Emmerich, "and buy nothing."`], ['Isolde', `Isolde looks into her basket. She moves the candles around, although they were straight. "They are a penny each," she says. She has got something in her throat.`]] }
        ],
        out: [['Isolde', `"Good night, Sir Emmerich," says Isolde.`], ['Emmerich', `"Until tomorrow, madam," says Sir Emmerich. "I seem to have run out."`]],
        again: `"One, if you please," says Sir Emmerich, on the stairs.`
    },
    {
        id: 'TamIsolde', who: ['Tam', 'Isolde'], about: 'burns',
        lines: [
            ['Isolde', `"Wax," says Isolde. She holds out her hand, with the fingers up. "That was a big one, for the chapel. I was nine."`],
            ['Tam', `"Bronze," says Tam. He rolls up his sleeve.\n\nShe bends down to look at it. "That is clean work," says Isolde. "Mine went all over the place."`],
            ['Tam', `"What did you put on it?"\n\n"Butter," says Isolde.\n\n"You mustn't," says Tam. "It cooks." He goes red, on the side that can. "I did, too," he says.`],
            ['Isolde', `They have got their arms next to each other on the rail, his and hers, like two maps of the same country in different sizes. She puts one smooth finger on a mark near his elbow. "And that?" she says.`],
            ['Tam', `"That one's from a pie," says Tam.`]
        ],
        sides: [
            { text: 'That is the best one', likes: ['Tam', 'Isolde'], hurts: null, lines: [['Isolde', `Isolde laughs. It is quite short, and it seems to have surprised her. She puts two fingers on her own mouth, to see what it was.`], ['Tam', `Tam does not move at all. He looks like a man who has got a bird on his hand.`]] },
            { text: '(Look at the wall)', likes: ['Tam', 'Isolde'], hurts: null, lines: [['Tam', `There is a crack in the wall, and you learn a great deal about it. Behind you nobody says anything for a while. "Cherry," says Tam at last. He means the pie.`], ['Isolde', `"I like cherry," says Isolde.`]] }
        ],
        outText: 'Leave them alone',
        out: [['Isolde', `You go up two steps, and you find that you have to do up your shoe. When you look around she has got her basket on her arm again. "It is late," says Isolde. She does not go.`]],
        again: `Tam has got a new burn on his thumb. It is a very small one, and he is showing it to Isolde.`
    },
    {
        id: 'GarrickMaud', who: ['Garrick', 'Maud'], about: 'the stairs, last winter',
        lines: [
            ['Maud', `"Sixty," says Maud. "Alive. In a barrel. I said, is it a good barrel? And he said, it is the best barrel in Beggerit."`],
            ['Garrick', `"It WAS," says Garrick. "Until the seventh step."`],
            ['Maud', `"He carried it up. Nobody had asked him to carry it UP. The kitchen is DOWN."\n\n"I wanted to show it to people," says Garrick.`],
            ['Garrick', `There is a silence. Several people around you have stopped talking, and they are smiling at their mugs. "You could hear them go," says Garrick. "One step at a time. All sixty of them. It was like somebody clapping, very slowly."`],
            ['Maud', `"There was a wedding in here," says Maud. "In white."`],
            ['Garrick', `Garrick puts both of his hands over his face. The rings are jingling. "The bride caught NINE," he says.`]
        ],
        sides: [
            { text: 'It sounds like a good barrel', likes: 'Garrick', hurts: null, lines: [['Garrick', `"THANK you!" says Garrick. "It never leaked a DROP. It only OPENED."`], ['Maud', `"I still find one now and then," says Maud. "Behind the big cupboard. They've done very well for themselves."`]] },
            { text: 'He should pay you for them', likes: 'Maud', hurts: null, lines: [['Maud', `"He did," says Maud. "He paid for all sixty. And then he bought the bride a new dress. And then he cried." She looks at Garrick with something like respect. "In that order," she says.`]] }
        ],
        out: [['Maud', `"To the bride," says Maud.`], ['Garrick', `"To the bride!" says everybody who was there. There seem to have been a great many people at that wedding.`]],
        again: `Garrick is carrying one of Maud's baskets. He is carrying it DOWN. Everybody is watching his feet.`
    },
    {
        id: 'GarrickOsk', who: ['Garrick', 'Osk'], about: 'an old bill',
        lines: [
            ['Garrick', `"Six barrels," says Garrick. "Delivered in the year of the big wind. Two gold each. That's TWELVE, Osk."`],
            ['Osk', `Osk goes on wiping. "What was in them?" he says.\n\n"Beer," says Garrick. "YOUR beer. I only made the barrels."`],
            ['Osk', `"And where did the beer go?"\n\nGarrick looks at the ceiling. "There was a party," he says.`],
            ['Osk', `"Whose party?" says Osk.\n\n"Mine," says Garrick, rather quietly. "I had just finished six barrels."`],
            ['Osk', `Osk takes the chalk. He writes a twelve on the bar. He writes a twelve next to it. He looks at the two of them for a while, and then he draws a line through both, with one stroke. It looks as if it had been troubling him for years.`]
        ],
        sides: [
            { text: 'So nobody owes anybody', likes: 'Osk', hurts: null, lines: [['Osk', `"No," says Osk. He seems to stand a little straighter.`], ['Garrick', `"But I LIKED it when you owed me," says Garrick. "What am I supposed to shout about now?"`]] },
            { text: 'What about the barrels?', likes: 'Garrick', hurts: null, lines: [['Garrick', `"YES," says Garrick. "What ABOUT the barrels? He has still got them!"`], ['Osk', `Osk looks at him, and then he looks at what Garrick is sitting on. Garrick looks down. He knocks on it. "Oh, HELLO," says Garrick.`]] }
        ],
        out: [['Garrick', `"Then it's all paid," says Garrick. He looks quite lost. "We should have a party."\n\nOsk picks up the chalk again.`]],
        again: `Garrick is telling Osk about six barrels. Osk points at the bar. There is still a twelve on it, very faint, with a line through it.`
    },
    {
        id: 'OskIsolde', who: ['Osk', 'Isolde'], about: 'counting',
        lines: [
            ['Isolde', `"You had fourteen on Monday," says Isolde. "I count nine. I am not saying anything. I only count nine."`],
            ['Osk', `"There were thirty-two cups," says Osk. "On Monday. There are thirty-one."`],
            ['Isolde', `"I have no use for a cup."\n\n"I have no use for five candle ends," says Osk.`],
            ['Osk', `They look at each other over the bar. It is like watching two locks. Then Isolde puts her hand into her basket, and she takes out a cup. There is wax in it. "It is exactly the right size," she says.`],
            ['Isolde', `Osk puts his hand under the bar, and he takes out a small box. There are five candle ends in it, side by side, in order of size. "I read with them," says Osk.\n\n"You can't read," says Isolde.\n\n"No," says Osk. "I look at the drawings."`]
        ],
        sides: [
            { text: 'You could just give them to each other', likes: ['Osk', 'Isolde'], hurts: null, lines: [['Isolde', `They both look at you as if you had taken off your shirt. "GIVE," says Isolde.`], ['Osk', `But when she has gone home there is a new candle on the bar, and it isn't an end. And the next evening there are thirty cups. Nobody ever mentions it.`]] },
            { text: 'Somebody owes somebody a penny', likes: null, hurts: null, lines: [['Osk', `Both of them have got a penny in their hand before you have finished. They put them down on the bar at the same time. They look at them. It is a very difficult moment, and then they both take their own one back.`]] }
        ],
        out: [['Isolde', `"Nine," says Isolde.`], ['Osk', `"Thirty-one," says Osk.\n\nIt sounds like good night.`]],
        again: `Isolde has counted the candles, and Osk has counted the cups. They have nodded to each other.`
    },
    {
        id: 'OskErasmus', who: ['Osk', 'Erasmus'], about: 'the ceiling',
        lines: [
            ['Osk', `"That pile," says Osk. "I need to paint behind it."`],
            ['Erasmus', `"You can't move that one," says Erasmus. "I am reading it."\n\n"All of it?"\n\n"From the top," says Erasmus.`],
            ['Osk', `Osk takes hold of the pile, and he lifts it by about a finger. Somewhere above you there is a long, slow noise, like a ship that is thinking. Some dust comes down. Osk puts the pile back.`],
            ['Erasmus', `All three of you look at the ceiling. "How long has that been the case?" says Erasmus.\n\n"There was a post there," says Osk. "Then I didn't see it for a while. Because of the books."`],
            ['Osk', `"So the house is standing on them," says Osk.\n\nErasmus takes off his glasses. You have never seen a man look so happy. "On which ONES?" he says.`]
        ],
        sides: [
            { text: 'Put the post back', likes: 'Osk', hurts: null, lines: [['Osk', `Osk finds the post. It is behind the bar, and he has been hanging his cloth on it. It takes four people to put it in.`], ['Erasmus', `"It was better before," says Erasmus. But nobody has ever painted that wall, and he has put his chair back exactly where it was.`]] },
            { text: 'What is at the bottom?', likes: 'Erasmus', hurts: null, lines: [['Erasmus', `Erasmus lies down on the floor with his candle, to look. "The history of cheese," he says from down there. "In three volumes." His voice has gone a bit thick. "I KNEW that I had saved it for something."`], ['Osk', `Osk draws a small book on his slate, next to the bucket, and the jug, and the egg.`]] }
        ],
        out: [['Osk', `"Don't finish that one," says Osk to Erasmus.`], ['Erasmus', `"I wouldn't dream of it," says Erasmus.`]],
        again: `Erasmus has put a new book on the pile. He asked Osk first.`
    },
    {
        id: 'MaudWren', who: ['Maud', 'Wren'], about: 'a swap',
        lines: [
            ['Maud', `"One key," says Maud. She puts it down on the floor between them. It is green, and there is a snail on it.`],
            ['Wren', `"One key," says Wren. She puts hers next to it. "Mine's dry."`],
            ['Maud', `"A bottle. There's a letter in it, but you can't read it."\n\n"I can't read ANYTHING," says Wren. "That's not a fault. What do you want for it?"`],
            ['Wren', `They are squatting on the boards like two children. There is river on one side, and floor on the other side. Wren pushes a comb across. Maud looks at her own hair in a spoon, and she pushes it back.`],
            ['Maud', `"What have you got that's really good?" says Maud.\n\nWren looks over her shoulder. She opens her hand a little bit, and she shuts it again.\n\n"Ooh," says Maud.`]
        ],
        sides: [
            { text: 'What was it?', likes: null, hurts: null, lines: [['Wren', `"What was WHAT?" says Wren.`], ['Maud', `"I didn't see anything," says Maud. They have both got exactly the same face on. You will never find out.`]] },
            { text: '(Put a button down between them)', likes: ['Maud', 'Wren'], hurts: null, lines: [['Maud', `They look at the button. They look at each other. "He can stay," says Maud.`], ['Wren', `You go home with a horseshoe, half of a flute, and a stone with a hole in it. You have no idea how that happened. It feels as if you had won.`]] }
        ],
        out: [['Maud', `"Bottle and snail," says Maud, "for the comb and the thing in your hand."`], ['Wren', `"The snail STAYS?" says Wren.\n\nThey shake hands on it. The snail has not been asked.`]],
        again: `There is a snail on Wren's shelf. It has got its own line of chalk. It is some way outside it.`
    },
    {
        id: 'MaudHesta', who: ['Maud', 'Hesta'], about: 'being ten',
        lines: [
            ['Maud', `"We had a house," says Maud. "Under the bridge. Three chairs, and a pot, and a cat that wasn't ours."`],
            ['Hesta', `"It wasn't a house. It was a blanket," says Hesta.\n\n"It had a DOOR," says Maud.`],
            ['Maud', `"And every single day this one would come in, and say, Maud, the house is on fire. And we had to carry everything out. The chairs. The cat."`],
            ['Hesta', `"You never took it seriously," says Hesta. "You used to stop, to do your hair."`],
            ['Maud', `"It wasn't on FIRE, Hesta."\n\n"It COULD have been," says Hesta. They look at each other. Hesta's mouth goes first.`],
            ['Hesta', `"I got the cat out every time," says Hesta, when she can speak again. "Every single time."\n\n"You did," says Maud. "He hated you."`]
        ],
        sides: [
            { text: 'What happened to the house?', likes: null, hurts: null, lines: [['Hesta', `They both stop. "The river had it," says Hesta. "One night."`], ['Maud', `"I went down in the morning, to look," says Maud. She pushes something across the table with one finger. It is the lid of a very small pot. "I'd forgotten that I had that," she says. She hadn't.`]] },
            { text: 'Who was in charge?', likes: ['Maud', 'Hesta'], hurts: null, lines: [['Maud', `"SHE was," says Maud.\n\n"SHE was," says Hesta.`], ['Hesta', `"The cat was," they say.`]] }
        ],
        out: [['Hesta', `"I could sit under there now," says Hesta. "For an hour. With a door."`], ['Maud', `"There's room," says Maud. "Bring your own blanket."`]],
        again: `Somebody has hung a blanket over the table by the fire. There are four boots sticking out from under it. "The house is on fire," says one end of it, very sleepily.`
    },
    {
        id: 'WrenIsolde', who: ['Wren', 'Isolde'], about: 'candle ends',
        lines: [
            ['Isolde', `"I put forty candles in this house every evening," says Isolde. "And every morning there should be forty ends. There are thirty-one."`],
            ['Wren', `"That's a lot of ends," says Wren. She is looking at the ceiling. She has put both of her hands behind her back.`],
            ['Isolde', `"I melt them down. I need them." Isolde holds the lantern a little higher. There is wax on Wren's sleeve, and on her apron, and quite a lot of it in her hair. "I wonder," says Isolde, "who it could be."`],
            ['Wren', `"It might be mice," says Wren.\n\n"It might," says Isolde. "Do they read?"`],
            ['Wren', `Wren goes dark red. "Only as far as K," she says.`]
        ],
        sides: [
            { text: 'She only wants to read at night', likes: 'Wren', hurts: null, lines: [['Isolde', `Isolde does not say anything. She looks for something in the bottom of her basket, and it takes her a while. It is a whole one, and it is quite a thick one. "That will last you to M," she says.`], ['Wren', `Wren holds it as if it were a baby. "And after M?" she says.\n\n"Then you will come and tell me," says Isolde, "what comes after M."`]] },
            { text: 'You should give them back, Wren', likes: 'Isolde', hurts: 'Wren', lines: [['Wren', `Wren turns out her pockets. There are nine of them, and each one has been burned down to almost nothing. She puts them in the basket, one at a time.`], ['Isolde', `Isolde looks at them. You can see that she would have liked to be asked first, and that she doesn't know how to say so now.`]] }
        ],
        out: [['Isolde', `"I shall put out some poison, for the mice," says Isolde. She thinks about it. "Or some cheese," she says.`]],
        again: `There is a small plate at the top of the stairs. There are nine candle ends on it, and a card. It says: MICE.`
    },
    {
        id: 'WrenHesta', who: ['Wren', 'Hesta'], about: 'real work',
        lines: [
            ['Hesta', `"You could be carrying water," says Hesta. "You're quick, and you've got two arms."`],
            ['Wren', `"I've got WORK," says Wren. She shows her the broom.\n\n"That's sweeping," says Hesta.`],
            ['Wren', `"Every night you put out a fire, and you go home," says Wren. "And who do you think goes down there in the morning? With a brush? There was a man's whole kitchen in the road last week. I had to look at every bit of it, to see if it was somebody's."`],
            ['Hesta', `Hesta has stopped with her mouth open. "That was YOU?" she says. "I thought that it was the wind."`],
            ['Wren', `"The wind doesn't put the forks together," says Wren.`]
        ],
        sides: [
            { text: 'That is work, Hesta', likes: 'Wren', hurts: null, lines: [['Hesta', `"Yes," says Hesta. She takes out her list, and she writes something at the top of it. She shows it to Wren.\n\n"I can't read that," says Wren.\n\n"It says: Wren," says Hesta.`], ['Wren', `Wren looks at it for a long time. "I'm not even up to W," she says.`]] },
            { text: 'She needs people for the water', likes: 'Hesta', hurts: null, lines: [['Hesta', `"I need people who LOOK," says Hesta slowly. "I've got plenty who can carry." She holds out her bucket. "You walk behind us, and you tell me what I've missed."`], ['Wren', `"You miss everything," says Wren. "It's DARK." But she has taken the bucket.`]] }
        ],
        out: [['Hesta', `"Did you find a boot?" says Hesta after a while. "A left one?"`], ['Wren', `"Number seventeen," says Wren.`]],
        again: `Wren is telling Hesta about the forks. Hesta is writing it down.`
    },
    {
        id: 'WrenErasmus', who: ['Wren', 'Erasmus'], about: 'the letter K',
        lines: [
            ['Wren', `"K," reads Wren. She has got her finger on the page. "Kih. Kid." She looks up. "Kid?"`],
            ['Erasmus', { show: 'ErasmusSmile', content: `"Kidney," says Erasmus.\n\n"What is this book ABOUT?" says Wren.` }],
            ['Erasmus', `"It was the only one with large letters," says Erasmus. "It is for surgeons. They have to read it from further away."`],
            ['Wren', `Wren turns the page. She looks at the picture for quite some time. She turns the book around, and she looks at it from there. "I've FOUND one of those," she says.`],
            ['Erasmus', { show: 'ErasmusAgitated', content: `"I beg your pardon?" says Erasmus.\n\n"On the floor," says Wren. "After the wedding. I thought that it was a purse."` }]
        ],
        sides: [
            { text: 'Try her with the cheese', likes: 'Wren', hurts: null, lines: [['Erasmus', `Erasmus gets it out from under the others. "C is for cheddar," he says. "We should have begun there. I was trying to be serious."`], ['Wren', `"This has got a K in it as well!" says Wren. Erasmus looks where she is pointing. "KNIFE," she reads. She frowns. "That's cheating," she says.`]] },
            { text: 'She is learning, though', likes: 'Erasmus', hurts: null, lines: [['Erasmus', { show: 'ErasmusSmile', content: `"She is the best pupil that I have ever had," says Erasmus.\n\n"How many have you had?" says Wren.\n\n"There was a goat," says Erasmus.` }]] }
        ],
        out: [['Wren', `"What comes after K?" says Wren.`], ['Erasmus', `Erasmus turns over a few pages, and he looks at what comes after K. He turns over a few more. "M," says Erasmus.`]],
        again: `"Kidney," says Wren to everybody who goes past. "K, I, D."`
    },
    {
        id: 'IsoldeErasmus', who: ['Isolde', 'Erasmus'], about: 'her best candle',
        lines: [
            ['Erasmus', `"The best one that you have got, please," says Erasmus. "I have come to an important chapter."`],
            ['Isolde', `Isolde does not reach into her basket. "What are you reading?" she says.\n\n"Does that make a difference?"\n\n"Yes," says Isolde.`],
            ['Erasmus', `Erasmus shows her the back of the book. She reads it, and she reads it again. "That is four pennies' worth of light," she says. "At the most. Nothing happens in it until the garden."`],
            ['Erasmus', { show: 'ErasmusAgitated', content: `"You have READ this?" says Erasmus.\n\n"I test them," says Isolde. "I have to burn them all the way down. What do you think that I do in the meantime?"` }],
            ['Isolde', `Erasmus has got to his feet. You have never seen him do it for anybody. He takes the books off the other chair, and he wipes it with his sleeve. Isolde looks at the chair, and she looks at the window. "One chapter," she says.`]
        ],
        sides: [
            { text: 'What happens in the garden?', likes: null, hurts: null, lines: [['Erasmus', { show: 'ErasmusAgitated', content: `"DON'T," says Erasmus, with both hands over his ears.` }], ['Isolde', `Isolde bends down, and she tells you, very quietly. It is a surprise. You look at Erasmus for the rest of the evening, and you feel sorry for him.`]] },
            { text: '(Give her your seat)', likes: ['Isolde', 'Erasmus'], hurts: null, lines: [['Isolde', `She sits down with her coat on. They read the same page, and she gets to the end of it first, and she waits, and she looks at the wall, very politely, until he has caught up.`]] }
        ],
        out: [['Isolde', `She gives him a candle in the end. It is not her best one. It is the second best. "You may have the best one," says Isolde, "when you get to the well."\n\n"There is a WELL?" says Erasmus.`]],
        again: `Erasmus has got to the garden. You can hear it from down here.`
    }
];
