import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FuzzList from './components/FuzzList';
import FuzzForm from './components/FuzzForm';

const App: React.FC = () => {
    return (
        <div>
            <Header />
            <main>
                <FuzzForm />
                <FuzzList />
            </main>
            <Footer />
        </div>
    );
};

export default App;