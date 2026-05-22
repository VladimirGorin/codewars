function generateHashtag(str) {
    var spaceRegex = /\s/g
    var strNoSpaces = str.replaceAll(spaceRegex, '')

    if (!strNoSpaces || strNoSpaces.length >= 140) {
        return false
    }

    return '#' + str.split(spaceRegex).map(letter => letter.charAt(0).toUpperCase() + letter.slice(1)).join('')
}

// https://www.codewars.com/kata/52449b062fb80683ec000024/train/javascript
// n + n = O(n)
