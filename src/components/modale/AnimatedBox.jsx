// import React, { useState } from 'react';
// import { Motion, spring, presets } from 'react-motion';

// const AnimatedBox = () => {
//     const [isVisible, setIsVisible] = useState(false);

//     const toggleAnimation = () => {
//         setIsVisible(!isVisible);
//     };

//     return (
//         <div style={{ textAlign: 'center', marginTop: '50px' }}>
//             <button onClick={toggleAnimation}>
//                 {isVisible ? 'Hide Box' : 'Show Box'}
//             </button>

//             <Motion
//                 defaultStyle={{ opacity: 0, y: -100 }} // Initial style when component mounts
//                 style={{
//                     opacity: spring(isVisible ? 1 : 0, presets.gentle), // Target opacity based on isVisible
//                     y: spring(isVisible ? 0 : -100, presets.wobbly),   // Target y position
//                 }}
//             >
//                 {interpolatingStyles => (
//                     <div
//                         style={{
//                             opacity: interpolatingStyles.opacity,
//                             transform: `translateY(${interpolatingStyles.y}px)`,
//                             width: '100px',
//                             height: '100px',
//                             backgroundColor: 'blue',
//                             margin: '20px auto',
//                         }}
//                     >
//                         Hello React Motion!
//                     </div>
//                 )}
//             </Motion>
//         </div>
//     );
// };

// export default AnimatedBox;

import React, { useState } from 'react';
import { TransitionMotion, spring, presets } from 'react-motion';

const ListAnimation = () => {
    const [items, setItems] = useState([
        { key: 'a', data: 'Item A', style: { height: 0, opacity: 0 } },
        { key: 'b', data: 'Item B', style: { height: 0, opacity: 0 } },
    ]);

    const addItem = () => {
        const newItem = {
            key: `item-${Date.now()}`,
            data: `New Item ${Math.floor(Math.random() * 100)}`,
            style: { height: spring(50, presets.gentle), opacity: spring(1, presets.gentle) },
        };
        setItems(prevItems => [...prevItems, newItem]);
    };

    const removeItem = (keyToRemove) => {
        setItems(prevItems =>
            prevItems.filter(item => item.key !== keyToRemove)
        );
    };

    const willLeave = () => ({
        height: spring(0),
        opacity: spring(0),
    });

    const willEnter = () => ({
        height: 0,
        opacity: 0,
    });

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <button onClick={addItem}>Add Item</button>
            <TransitionMotion
                willLeave={willLeave}
                willEnter={willEnter}
                styles={items.map(item => ({
                    key: item.key,
                    data: item.data,
                    style: {
                        height: spring(50, presets.gentle),
                        opacity: spring(1, presets.gentle),
                    },
                }))}
            >
                {interpolatedStyles => (
                    <div style={{ border: '1px solid #ccc', maxWidth: '300px', margin: '20px auto' }}>
                        {interpolatedStyles.map(config => (
                            <div
                                key={config.key}
                                style={{
                                    ...config.style,
                                    overflow: 'hidden', // Hide overflow during height animation
                                    padding: '10px',
                                    borderBottom: '1px dashed #eee',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                }}
                            >
                                <span>{config.data}</span>
                                <button onClick={() => removeItem(config.key)}>Remove</button>
                            </div>
                        ))}
                    </div>
                )}
            </TransitionMotion>
        </div>
    );
};

export default ListAnimation;