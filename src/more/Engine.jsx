const turbine = import.meta.env.BASE_URL + 'more/engine.webp'
const logo = import.meta.env.BASE_URL + 'mark.svg'

// Each part has its own plane and pivot. The front, impeller and hub use
// complementary masks on one shared texture, including in exploded view.
export function Engine({ split = false, closing = false }) {
  return (
    <div className="more-engine" aria-hidden="true" data-split={split}>
      {!closing && <img className="more-registration" alt="" width="1440" height="1440"
        src={import.meta.env.BASE_URL + 'more/registration.webp'} />}
      <div className="more-rig">
        <div className="more-shaft">
          {!closing && <>
            <div className="more-casing more-aft" />
            <div className="more-casing more-channel" />
            <div className="more-casing more-stator" />
            <div className="more-casing more-bed" />
          </>}
          <div className="more-housing">
            <img src={turbine} width="1254" height="1254" alt="" fetchPriority={closing ? 'auto' : 'high'} />
          </div>
          <div className="more-impeller">
            <img className="more-rotor" src={turbine} alt="" width="1254" height="1254" />
          </div>
          {!closing && <>
            <div className="more-hub">
              <img src={turbine} alt="" width="1254" height="1254" />
              <img className="more-hub-mark" src={logo} width="48" height="32" alt="" />
            </div>
            <div className="more-glass" />
          </>}
        </div>
      </div>
    </div>
  )
}

export function Coupler() {
  return (
    <div className="more-coupler" aria-hidden="true">
      <svg viewBox="0 0 420 130" preserveAspectRatio="none" fill="none">
        <path d="M0 10H84L139 65H281L336 10H420M0 120H84L139 65H281L336 120H420M0 65H420"
          stroke="currentColor" strokeWidth="2" />
        <path className="more-current" d="M0 10H84L139 65H281L336 120H420M420 10H336L281 65H139L84 120H0"
          pathLength="2" stroke="var(--more-red)" strokeWidth="3" />
      </svg>
      <div className="more-joint">
        <img alt="" src={turbine} width="1254" height="1254" />
        <span />
      </div>
    </div>
  )
}
