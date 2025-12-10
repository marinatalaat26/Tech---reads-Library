
import { Link } from 'react-router-dom'
import clsx from 'clsx'
import Github from 'shared/assets/icons/github.svg?react'
import Email from 'shared/assets/icons/email.svg?react'

import './footer.scss'

// أيقونة لينكدإن باللون الأزرق
const LinkedInIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="#0077B5"  // اللون الأزرق الرسمي للينكدإن
        width="24"
        height="24"
    >
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0h4.79v2.2h.07c.67-1.27 2.3-2.6 4.73-2.6 5.06 0 6 3.33 6 7.66V24h-5v-7.08c0-1.69-.03-3.87-2.36-3.87-2.37 0-2.73 1.85-2.73 3.76V24h-5V8z"/>
    </svg>
);

export const Footer = ({ className }: { className?: string }) => { 
    return (
        <div className={clsx('footer', className)}>
            <div className='footer__wrapper _container'>
                {/* العمود الأول: كتب مشهورة */}
                <div className='footer__col'>
                    <h5 className='footer__header'>Popular books</h5>
                    <ul className='footer__list'>
                        <li>
                            <Link to='/books/Python'>Python</Link>
                        </li>
                        <li>
                            <Link to='/books/JavaScript'>JavaScript</Link>
                        </li>
                        <li>
                            <Link to='/books/TypeScript'>TypeScript</Link>
                        </li>
                        <li>
                            <Link to='/books/Android'>Android</Link>
                        </li>
                    </ul>
                </div>

                {/* العمود الثاني: معلومات عني */}
                <div className='footer__col'>
                    <h5 className='footer__header'>About me</h5>
                    <ul className='footer__list'>
                        <li>
                            <LinkedInIcon />
                            <a
                                href='https://www.linkedin.com/in/marinaatalaat?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
                                target='_blank'
                                rel='noreferrer'>
                                LinkedIn
                            </a>
                        </li>
                        <li>
                            <Github />
                            <a
                                href='http://github.com/marinatalaat26'
                                target='_blank'
                                rel='noreferrer'>
                                GitHub
                            </a>
                        </li>
                        <li>
                            <Email />
                            <a
                                href='mailto:engmarina62@gmail.com'
                                target='_blank'
                                rel='noreferrer'>
                                Email
                            </a>
                        </li>
                    </ul>
                </div>

                {/* العمود الثالث: روابط مفيدة */}
                <div className='footer__col'>
                    <h5 className='footer__header'>Useful links</h5>
                    <ul className='footer__list'>
                        <li>
                            <a
                                href='https://api.itbok.store/'
                                target='_blank'
                                rel='noreferrer'>
                                API used
                            </a>
                        </li>
                        <li>
                            <a
                                href='https://tbook.store/books/free'
                                target='_blank'
                                rel='noreferrer'>
                                Free eBooks
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* السطر السفلي للتصميم */}
            <div className='footer__bottom' style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#777' }}>
                Designed by Eng Marina Talaat Fayez © 2025
            </div>
        </div>
    )
}
