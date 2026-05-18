function firstNonRepeatingLetter(s) {
  for (const ch of s) {
    if(s.split('').filter(x => x.toLowerCase() === ch.toLowerCase()).length === 1){
      console.log(ch)
      return ch
    }
  }

  return ''
}

// https://www.codewars.com/kata/52bc74d4ac05d0945d00054e/train/javascript
