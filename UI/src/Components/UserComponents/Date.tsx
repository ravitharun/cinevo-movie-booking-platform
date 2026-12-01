export const GetCurrDate = () => {

    const d = new Date()
    return d.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',

    });
}