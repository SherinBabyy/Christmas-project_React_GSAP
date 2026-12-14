import SnowfallEffect from 'react-snowfall'

function Snowfall() {

  const baseStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none"
  }

  return (
    <>
      {/* Distant snow */}
      <SnowfallEffect
        snowflakeCount={100}
        radius={[0.4, 1.2]}
        speed={[0.2, 0.6]}
        wind={[-0.2, 0.4]}
        color="rgba(255,255,255,0.5)"
        style={{ ...baseStyle, zIndex: 1 }}
      />

      {/* Middle snow */}
      <SnowfallEffect
        snowflakeCount={45}
        radius={[1, 2.5]}
        speed={[0.5, 1.2]}
        wind={[-0.3, 0.8]}
        color="rgba(255,255,255,0.8)"
        style={{
          ...baseStyle,
          zIndex: 2,
          filter: "blur(0.5px)"
        }}
      />

      {/* Foreground snow */}
      <SnowfallEffect
        snowflakeCount={12}
        radius={[2.5, 5]}
        speed={[1, 2]}
        wind={[0.2, 1]}
        color="rgba(255,255,255,0.5)"
        style={{
          ...baseStyle,
          zIndex: 3,
          filter: "blur(2px)"
        }}
      />
    </>
  )
}

export default Snowfall