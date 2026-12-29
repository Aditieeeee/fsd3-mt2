// TODO: Replace with your real Name and Roll Number!
const STUDENT_NAME = 'ADITI GUPTA';
const ROLL_NUMBER = '2500320100068';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>Campus Lost and Found Portal &middot; Full Stack Development MT2</span>
        <span className="footer-student">
          {STUDENT_NAME} &nbsp;|&nbsp; Roll No: {ROLL_NUMBER}
        </span>
      </div>
    </footer>
  );
}

export default Footer;