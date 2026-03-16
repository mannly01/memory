var flipped = 0;
var pair = [];
var cards = [
	'card-1', 'card-2', 'card-3', 'card-4', 'card-5', 'card-6', 'card-7', 'card-8',
	'card-9', 'card-10', 'card-11', 'card-12', 'card-13', 'card-14', 'card-15', 'card-16'
];
var faces = [
	'01_ace', '02_two', '03_three', '04_four', '05_five', '06_six', '07_seven', '08_eight'
];
var pairedCards = [];
var currentCard;
var currentPlayer = 1;
var player1Score = 0;
var player2Score = 0;

function shuffle(array)
{
	"use strict";
	var currentIndex = array.length;
	var tempValue;
	var randomIndex;

	while (0 !== currentIndex)
	{
		randomIndex = Math.floor(Math.random() * currentIndex);
		currentIndex -= 1;

		tempValue = array[currentIndex];
		array[currentIndex] = array[randomIndex];
		array[randomIndex] = tempValue;
	}

	return array;
}

function resetCards(paired)
{
	"use strict";
	$('.card').click(function()
	{
		$(this).unbind('click');
		if (this !== currentCard)
		{
			currentCard = this;
			checkForPair();
		}
	});

	if (!paired)
	{
		pair.forEach(function(card) {
			$('div[id='+card+']').flip(false);
		});
		$('#player'+currentPlayer).attr('class', 'player');
		if (currentPlayer === 1)
		{
			currentPlayer = 2;
		}
		else
		{
			currentPlayer = 1;
		}
		$('#player'+currentPlayer).attr('class', 'player active');
	}
	else
	{
		if (currentPlayer === 1)
		{
			player1Score++;
			$('#player1').text('Player 1: '+player1Score);
		}
		else
		{
			player2Score++;
			$('#player2').text('Player 2: '+player2Score);
		}
		pair.forEach(function(card) {
			pairedCards.push(card);
		});
	}
	pairedCards.forEach(function(card) {
		$('div[id='+card+']').unbind('click');
	});
	flipped = 0;
	pair = [];
	currentCard = null;

	console.log('Paired Cards: '+pairedCards.length);
	if (pairedCards.length === 16)
	{
		if (player1Score > player2Score)
		{
			window.alert("Congratulations! Player 1 won the game!");
		}
		else if (player2Score > player1Score)
		{
			window.alert("Congratulations! Player 2 won the game!");
		}
		else
		{
			window.alert("The game was a tie!");
		}
	}
}

function checkForPair()
{
	"use strict";
	pair.push($(currentCard).attr('id'));
	$(currentCard).flip('toggle');
	flipped++;

	if (flipped === 2)
	{
		var card1 = $('div[id='+pair[0]+'] .back img').attr('alt');
		var card2 = $('div[id='+pair[1]+'] .back img').attr('alt');

		if (card1 !== card2)
		{
			$('.card').unbind('click');
			window.setTimeout(resetCards, 2000);
		}
		else
		{
			$('.card').unbind('click');
			window.setTimeout(function() {
				resetCards(true);
			}, 1000);
		}
	}
}

$(function()
{
	"use strict";
	shuffle(cards);
	$('#player'+currentPlayer).attr('class', 'player active');

	$('.logo').attr('src', 'images/back.jpg');
	for (var i=0;i<cards.length;i++)
	{
		if (i < 8)
		{
			$('div[id='+cards[i]+'] .back img').attr('src', 'images/'+faces[i]+'.jpg');
			$('div[id='+cards[i]+'] .back img').attr('alt', faces[i]);
		}
		else
		{
			$('div[id='+cards[i]+'] .back img').attr('src', 'images/'+faces[i-8]+'.jpg');
			$('div[id='+cards[i]+'] .back img').attr('alt', faces[i-8]);
		}
	}

	$('.card').click(function()
	{
		$(this).unbind('click');
		if (this !== currentCard)
		{
			currentCard = this;
			checkForPair();
		}
	});
	$('.card').flip({
		axis: 'y',
		reverse: true,
		trigger: 'manual'
	});

	$('.restart').click(function()
	{
		$(this).css('background-color', '#3f3490');
		$(this).css('border-color', '#fff');
		$(this).css('color', '#fff');
		location.reload();
	});
});