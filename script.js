let seats = document.querySelectorAll('.seat');

seats.forEach(seat => {

    seat.addEventListener('click', () => {

        if(seat.classList.contains('green')){
            seat.classList.remove('green');
            seat.classList.add('red');
        }
        else{
            seat.classList.remove('red');
            seat.classList.add('green');
        }

    });

});