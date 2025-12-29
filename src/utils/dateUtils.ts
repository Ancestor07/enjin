// utils/dateUtils.js
export const toDate = (dateValue: any) =>
    dateValue?.toDate ? dateValue.toDate() : new Date(dateValue);


export const formatDate = (dateValue: any, locale = 'en-US') => {
    const d = toDate(dateValue);
    return d.toLocaleDateString(locale, {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    });
};


export const formatTime = (dateValue: any, locale = 'en-US') => {
    const d = toDate(dateValue);
    return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
};