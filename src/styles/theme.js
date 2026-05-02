export const colors = {
  bg: '#fef5f7',
  card: '#ffffff',
  primary: '#c27e8f',
  primaryLight: '#faeef2',
  primarySoft: '#f0dbe1',
  active: '#f0b8c9',
  text: '#b25d73',
  textLight: '#cfa6b4',
  borderLight: '#f7e4ea'
};

export const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: colors.bg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  card: {
    maxWidth: '500px',
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: '32px',
    padding: '32px 28px',
    textAlign: 'center',
    boxShadow: '0 8px 30px rgba(210, 120, 150, 0.15)'
  },
  title: {
    fontSize: '1.8rem',
    color: colors.primary,
    marginBottom: '28px'
  },
  btnStart: {
    backgroundColor: colors.primarySoft,
    border: 'none',
    padding: '10px 20px',
    borderRadius: '40px',
    fontSize: '0.9rem',
    color: colors.text,
    cursor: 'pointer'
  },
  btnActive: {
    backgroundColor: colors.active,
    border: 'none',
    padding: '10px 20px',
    borderRadius: '40px',
    fontSize: '0.9rem',
    color: '#9b4f63',
    cursor: 'pointer'
  },
  btnStop: {
    backgroundColor: colors.primarySoft,
    border: 'none',
    padding: '10px 20px',
    borderRadius: '40px',
    fontSize: '0.9rem',
    color: colors.text,
    cursor: 'pointer'
  },
  slideNumber: {
    backgroundColor: colors.primaryLight,
    color: colors.primary,
    fontSize: '7rem',
    fontWeight: 'bold',
    padding: '40px 20px',
    borderRadius: '48px',
    marginBottom: '20px'
  },
  navBtn: {
    backgroundColor: colors.primarySoft,
    border: 'none',
    padding: '8px 16px',
    borderRadius: '30px',
    fontSize: '0.8rem',
    color: colors.text,
    cursor: 'pointer'
  },
  commandBadge: {
    backgroundColor: colors.borderLight,
    padding: '6px 14px',
    borderRadius: '30px',
    fontSize: '0.75rem',
    color: colors.text
  }
};