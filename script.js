for (let i = 1; i <= 50; i++) {

    if (i % 3 != 0 && i % 5 != 0) {

        show.innerHTML += `<p style= "color:red;"> ${i}no condition </P>`

    } else if (i % 3 == 0 && i % 5 == 0) {
        show.innerHTML += `<p style= "color:green;"> ${i} fizz buzz </P>`


    }
    else if (i % 3 == 0) {
        show.innerHTML += `<p style= "color:blue;"> ${i} fizz </p> `

    } else if (i % 5 == 0) {

        show.innerHTML += `<p style= "color:purple;"> ${i}  buzz </p>`

    }
}


for (let m = 99; m >= 1; m--) {
    shows.innerHTML += `<p style= "color:black;font-weight:bold;"> ${m}  
    bottles of beer on the wall, ${m} bottles of beer.
    Take one down and pass it around, ${m - 1} bottles of beer on the wall. </P>`
}