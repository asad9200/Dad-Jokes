const screen=document.getElementById('joke')
const btn= document.getElementById('btnjoke')

btn.addEventListener('click', gotofun)
gotofun();

async function gotofun(){
    const config={
        headers:{
            Accept: 'application/json',
        },
    }
    const res=await fetch('https://icanhazdadjoke.com', config)
    const data=await res.json();
    screen.innerHTML= data.joke
}

// const jokeEl = document.getElementById('joke')
// const jokeBtn = document.getElementById('btnjoke')

// jokeBtn.addEventListener('click', generateJoke)

// generateJoke()

// // USING ASYNC/AWAIT
// async function generateJoke() {
//   const config = {
//     headers: {
//       Accept: 'application/json',
//     },
//   }

//   const res = await fetch('https://icanhazdadjoke.com', config)

//   const data = await res.json()

//   jokeEl.innerHTML = data.joke
// }