document.getElementById('btn-user-info')
    .addEventListener('click', function () {
        const userInfo = document.getElementById('user-info');
        userInfo.innerHTML = 'User logged in successfully.';

    });




     //add event listener in button
        document.getElementById('btn-update')
        .addEventListener('click', function(){
            //get input element
            const nameInfo = document.getElementById('input-name');
            //get input element value
            name = nameInfo.value;
            //set the value in p tag
            const nameP = document.getElementById('user-name');
            nameP.innerText = name;
        });