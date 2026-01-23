using System;
using System.Numerics;
using PicoGK;

namespace PicoLEAP
{
    public class RocketNozzle : IImplicit
    {
        float m_fHeight;
        float m_fRadiusThroat;
        float m_fRadiusExit;
        float m_fWallThickness;

        public RocketNozzle(float fHeight, float fRadiusThroat, float fRadiusExit, float fWallThickness)
        {
            m_fHeight = fHeight;
            m_fRadiusThroat = fRadiusThroat;
            m_fRadiusExit = fRadiusExit;
            m_fWallThickness = fWallThickness;
        }

        public float fSignedDistance(in Vector3 vec)
        {
            // Simple de Laval nozzle approximation using a cosine curve for the bell shape
            // The nozzle is aligned along the Z axis from 0 to m_fHeight

            float z = vec.Z;
            
            // 1. Outside bounds check (infinite cylinder approximation for bounding)
            if (z < 0 || z > m_fHeight)
            {
                // Returns positive (outside) if above or below the nozzle area
                // Using a soft transition for SDF validness
                float distZ = (z < 0) ? -z : z - m_fHeight;
                return distZ + 0.1f; // Add a bit to ensure it's strictly outside
            }

            // 2. Calculate the radius of the nozzle at height Z
            // We want a curve that starts wide (chamber/throat transition), goes in to throat, then flares out
            // Let's simplify: Start at throat (z=0) and flare to exit (z=Height)
            // Parabolic or Power law approximation: R(z) = R_throat + (R_exit - R_throat) * (z/H)^0.8
            
            float t = z / m_fHeight;
            float currentRadius = m_fRadiusThroat + (m_fRadiusExit - m_fRadiusThroat) * MathF.Pow(t, 0.8f);

            // 3. Calculate distance from the central axis (2D radius in XY plane)
            float distFromAxis = MathF.Sqrt(vec.X * vec.X + vec.Y * vec.Y);

            // 4. Create the wall shell
            // The surface is at distFromAxis == currentRadius
            // We want a wall of thickness m_fWallThickness
            
            // Distance to the center line of the wall
            float distToWallCenter = MathF.Abs(distFromAxis - currentRadius);
            
            // Signed distance:
            // Negative = Inside the wall material
            // Positive = Outside the wall material
            return distToWallCenter - (m_fWallThickness * 0.5f);
        }
    }
}
