
import React from 'react'


export default function Button({children, variant = "primary", className="",...props}) {

    
        const variantClass = variant === "outline" ? "btn-outline" : "btn-primary"

        const classes = `${variantClass} ${className}`.trim()

    return (

        <button className={classes} {...props}>

            {/* ↓ INDICA QUEM FAZ A AÇÃO */}

            {children}

        </button>

    );

}