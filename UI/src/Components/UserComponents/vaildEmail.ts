export const ValidEmail = (userEmail: String | any) => {

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;

    if (!gmailRegex.test(userEmail)) {



        return false
    }
    return true;



}