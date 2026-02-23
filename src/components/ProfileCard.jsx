import Avatar from './Avatar';
import Button from './Button';
import Bio from './Bio';

import avatarSrc from '../assets/avatar-jessica.jpeg';

const socialLinks = [
    {key: 1, name: "Github"},
    {key: 2, name: "Frontend Mentor"},
    {key: 3, name: "LinkedIn"},
    {key: 4, name: "Twitter"},
    {key: 5, name: "Instagram"}
];

function ProfileCard() {
    const name = "Jessica Randall";
    const location = "New York, USA";
    const hobbies = "Traveling, cooking, and photography";
    const avatarDesc = "This is the profile picture"

    const logger = () => console.log(`Clicked on ${link.name}`)

    return (
        <div className='flex flex-col items-center rounded-[10px] p-[10px] bg-gray-800 w-[20%]'>
            <Avatar 
                src={avatarSrc} 
                alt={avatarDesc} 
            />

            <Bio 
                name={name} 
                location={location} 
                hobbies={hobbies} 
            />

            <div className='flex flex-col items-center gap-[10px] w-full'>
                {socialLinks.map(link => {
                    return (
                        <Button 
                            onclick={logger} 
                            key={link.key} 
                            name={link.name}
                        />
                    )
                })}
            </div>
        </div>
    )
}  

export default ProfileCard;


