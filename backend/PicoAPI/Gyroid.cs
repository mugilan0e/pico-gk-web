using System;
using System.Numerics;
using PicoGK;

namespace PicoLEAP
{
    public class Gyroid : IImplicit
    {
        float m_fScale;
        float m_fThreshold;

        /// <summary>
        /// Creates a Gyroid implicit function
        /// </summary>
        /// <param name="fCellSizeMM">Size of one gyroid cell in millimeters</param>
        /// <param name="fThicknessMM">Thickness of the gyroid wall in millimeters</param>
        public Gyroid(float fCellSizeMM, float fThicknessMM)
        {
            // The gyroid function sin(x)cos(y)... has a period of 2*PI
            // We want one period to correspond to fCellSizeMM
            m_fScale = (2.0f * MathF.PI) / fCellSizeMM;
            
            // We simply use a threshold for the thickness
            // Since the gradient of the gyroid function isn't 1.0, this is an approximation
            // Ideally we'd normalize by the gradient magnitude, but this works for visual purposes
            m_fThreshold = 1.0f; // Approx value, tweaked for visuals relative to the function range [-1.5, 1.5]
            
            // Adjust threshold based on requested thickness relative to cell size
            // A value of ~0.5 gives a nice wall thickness for standard gyroids
            // We'll normalize roughly
            m_fThreshold = (fThicknessMM / fCellSizeMM) * 3.0f; 
        }

        public float fSignedDistance(in Vector3 vec)
        {
            // Gyroid equation: sin(x)cos(y) + sin(y)cos(z) + sin(z)cos(x) = 0
            
            // Scale input coordinates
            float x = vec.X * m_fScale;
            float y = vec.Y * m_fScale;
            float z = vec.Z * m_fScale;

            // Evaluate gyroid function
            float fVal =    MathF.Sin(x) * MathF.Cos(y) +
                            MathF.Sin(y) * MathF.Cos(z) +
                            MathF.Sin(z) * MathF.Cos(x);
            
            // We want a shell, so we look for values close to 0
            // Inside the wall: |fVal| < threshold
            // Signed distance: |fVal| - threshold
            // (Negative = inside wall, Positive = outside wall)
            
            // We divide by scale to bring it back roughly to mm units (first order approx)
            return (MathF.Abs(fVal) - m_fThreshold) / m_fScale;
        }
    }
}
