using Microsoft.AspNetCore.Mvc;
using PicoGK;
using System.Numerics;

namespace PicoAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GenerateController : ControllerBase
    {
        public class RocketRequest
        {
            public float Height { get; set; } = 80.0f;
            public float ThroatRadius { get; set; } = 12.0f;
            public float ExitRadius { get; set; } = 35.0f;
            public float WallThickness { get; set; } = 2.0f;
        }

        public class GyroidRequest
        {
            public float CellSize { get; set; } = 12.0f;
            public float Thickness { get; set; } = 1.5f;
            public float BoundingBoxSize { get; set; } = 50.0f;
        }

        [HttpPost("rocket")]
        public IActionResult GenerateRocket([FromBody] RocketRequest req)
        {
            try
            {
                string? tempFile = null;
                
                Library.Go(1.0f, () => {
                    var nozzle = new RocketNozzle(req.Height, req.ThroatRadius, req.ExitRadius, req.WallThickness);
                    
                    float maxR = req.ExitRadius + req.WallThickness + 5.0f;
                    BBox3 bounds = new BBox3(
                        -maxR, -maxR, -5.0f,
                        maxR, maxR, req.Height + 5.0f
                    );
                    
                    Voxels voxNozzle = new Voxels(nozzle, bounds);
                    tempFile = Path.GetTempFileName();
                    voxNozzle.mshAsMesh().SaveToStlFile(tempFile);
                });

                if (tempFile != null && System.IO.File.Exists(tempFile))
                {
                    var bytes = System.IO.File.ReadAllBytes(tempFile);
                    System.IO.File.Delete(tempFile);
                    return File(bytes, "application/octet-stream", "rocket_nozzle.stl");
                }
                
                return StatusCode(500, "Failed to generate model");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpPost("gyroid")]
        public IActionResult GenerateGyroid([FromBody] GyroidRequest req)
        {
            try
            {
                string? tempFile = null;
                
                Library.Go(0.5f, () => {
                    var gyroid = new Gyroid(req.CellSize, req.Thickness);
                    
                    float half = req.BoundingBoxSize / 2.0f;
                    BBox3 bounds = new BBox3(-half, -half, -half, half, half, half);
                    
                    Voxels voxGyroid = new Voxels(gyroid, bounds);
                    tempFile = Path.GetTempFileName();
                    voxGyroid.mshAsMesh().SaveToStlFile(tempFile);
                });

                if (tempFile != null && System.IO.File.Exists(tempFile))
                {
                    var bytes = System.IO.File.ReadAllBytes(tempFile);
                    System.IO.File.Delete(tempFile);
                    return File(bytes, "application/octet-stream", "gyroid.stl");
                }
                
                return StatusCode(500, "Failed to generate model");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }
    }
}
