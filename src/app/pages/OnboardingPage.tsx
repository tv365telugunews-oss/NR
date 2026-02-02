import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Onboarding } from '@/app/components/Onboarding';

export function OnboardingPage() {
  const navigate = useNavigate();

  // Check if already completed onboarding or if there's no temp phone
  useEffect(() => {
    const tempPhone = localStorage.getItem('newsrobo_temp_phone');
    const onboardingComplete = localStorage.getItem('newsrobo_onboarding_complete');
    
    if (!tempPhone) {
      // No temp phone means user didn't come from login page
      navigate('/login');
    } else if (onboardingComplete === 'true') {
      // Already completed onboarding
      navigate('/home');
    }
  }, [navigate]);

  const handleOnboardingComplete = (location: string, language: string) => {
    // Get the phone number from temporary storage
    const phone = localStorage.getItem('newsrobo_temp_phone') || '';

    // Create user account with phone number, location, and language
    const usersJson = localStorage.getItem('newsrobo_users');
    const users = usersJson ? JSON.parse(usersJson) : [];

    // Check if user already exists with this phone
    const existingUserIndex = users.findIndex((u: any) => u.phone === phone);
    
    let newUser;
    if (existingUserIndex !== -1) {
      // Update existing user
      newUser = {
        ...users[existingUserIndex],
        location,
        language,
      };
      users[existingUserIndex] = newUser;
    } else {
      // Create new user
      newUser = {
        id: Date.now().toString(),
        name: `User ${phone.slice(-4)}`, // Default name based on last 4 digits
        phone,
        location,
        language,
        joinedDate: new Date().toISOString(),
      };
      users.push(newUser);
    }

    // Save users list
    localStorage.setItem('newsrobo_users', JSON.stringify(users));

    // Set current user (without password field)
    const userWithoutPassword = { ...newUser };
    delete userWithoutPassword.password;
    localStorage.setItem('newsrobo_user', JSON.stringify(userWithoutPassword));

    // Mark onboarding as complete
    localStorage.setItem('newsrobo_onboarding_complete', 'true');
    localStorage.setItem('newsrobo_location', location);
    localStorage.setItem('newsrobo_language', language);

    // Clear temporary phone
    localStorage.removeItem('newsrobo_temp_phone');

    // Navigate to home
    navigate('/home');
    
    // Force page reload to update auth context
    window.location.reload();
  };

  return <Onboarding onComplete={handleOnboardingComplete} />;
}